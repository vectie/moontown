#include <archive.h>
#include <archive_entry.h>
#include <moonbit.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>

enum { MAX_OUTPUT = 24 * 1024 * 1024, MAX_ENTRIES = 1024, MAX_PATH = 512 };

static void write_u32(unsigned char *out, uint32_t n) {
  for (int i = 0; i < 4; i++) out[i] = (unsigned char)(n >> (i * 8));
}

/* No extraction to disk, subprocesses, callbacks, or retained managed pointers.
   The flat result is consumed by MoonBit's pathname and MIME validation. */
MOONBIT_FFI_EXPORT
moonbit_bytes_t moon_site_unzip(moonbit_bytes_t zip, int32_t zip_size) {
  struct archive *reader = archive_read_new();
  if (!reader) return moonbit_make_bytes(0, 0);

  unsigned char *out = NULL;
  size_t used = 0, capacity = 0;
  int entries = 0;
  moonbit_bytes_t result = NULL;
  if (archive_read_support_format_zip_seekable(reader) != ARCHIVE_OK ||
      archive_read_open_memory(reader, zip, (size_t)zip_size) != ARCHIVE_OK)
    goto done;

  struct archive_entry *entry;
  int status;
  while ((status = archive_read_next_header(reader, &entry)) == ARCHIVE_OK) {
    if (++entries > MAX_ENTRIES || archive_entry_is_encrypted(entry) != 0 ||
        archive_entry_symlink(entry) || archive_entry_hardlink(entry))
      goto done;
    if (archive_entry_filetype(entry) == AE_IFDIR) {
      if (archive_read_data_skip(reader) != ARCHIVE_OK) goto done;
      continue;
    }
    if (archive_entry_filetype(entry) != AE_IFREG) goto done;

    const char *name = archive_entry_pathname_utf8(entry);
    size_t name_size = name ? strlen(name) : 0;
    int64_t size = archive_entry_size(entry);
    if (name_size == 0 || name_size > MAX_PATH || size < 0 || size > MAX_OUTPUT)
      goto done;
    size_t end = used + 8 + name_size + (size_t)size;
    if (end > MAX_OUTPUT) goto done;
    if (end > capacity) {
      size_t next = capacity ? capacity * 2 : 32768;
      if (next < end) next = end;
      if (next > MAX_OUTPUT) next = MAX_OUTPUT;
      unsigned char *grown = realloc(out, next);
      if (!grown) goto done;
      out = grown;
      capacity = next;
    }

    write_u32(out + used, (uint32_t)name_size);
    write_u32(out + used + 4, (uint32_t)size);
    memcpy(out + used + 8, name, name_size);
    size_t offset = used + 8 + name_size;
    while (offset < end) {
      la_ssize_t n = archive_read_data(reader, out + offset, end - offset);
      if (n <= 0) goto done;
      offset += (size_t)n;
    }
    unsigned char extra;
    if (archive_read_data(reader, &extra, 1) != 0) goto done;
    used = end;
  }
  if (status == ARCHIVE_EOF && used > 0) {
    result = moonbit_make_bytes((int32_t)used, 0);
    memcpy(result, out, used);
  }

done:
  free(out);
  archive_read_free(reader);
  return result ? result : moonbit_make_bytes(0, 0);
}
