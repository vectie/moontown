///|
/// Transient, read-only drawer state. Bodies never enter Town persistence.
#derive(Debug, Eq)
priv enum ImportedOutputsCatalogState {
  CatalogIdle
  CatalogLoading
  CatalogReady(@imported_output_contract.Catalog)
  CatalogUnavailable(String)
}

///|
#derive(Debug, Eq)
priv enum ImportedOutputsTextState {
  TextIdle
  TextLoading
  TextReady(String)
  TextUnavailable(String)
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_value")
#derive(Debug, Eq)
priv struct ImportedOutputsState {
  open : Bool
  generation : Int32
  catalog : ImportedOutputsCatalogState
  book_handle : String
  artifact_id : String
  selection : @imported_output_contract.Selection?
  download_generation : Int32
  download : ImportedOutputsDownloadState
  text : ImportedOutputsTextState
  table : Result[@imported_output_contract.DataTable, String]?
  table_query : String
  table_page : Int32
  table_show : Bool
  table_view : TableViewState
  agenda : AgendaState
  geo : GeoState
  places : PlacesState
}

///|
priv enum ImportedOutputsMsg {
  OpenImportedOutputs
  CloseImportedOutputs
  RefreshImportedOutputs
  ChooseImportedBook(String)
  ChooseImportedOutput(String)
  ChooseImportedFile(String)
  DownloadImportedFile
  SearchImportedTable(String)
  PageImportedTable(Int32)
  ShowImportedTable(Bool)
  DownloadFilteredTable
  TableViewEvent(TableViewMsg)
  AgendaEvent(AgendaMsg)
  GeoEvent(GeoMsg)
  PlacesEvent(PlacesMsg)
  ImportedDownloadStatus(
    Int32,
    Int32,
    @imported_output_contract.Selection,
    Bool,
    String,
  )
  ImportedCatalogLoaded(Int32, String)
  ImportedTextLoaded(Int32, @imported_output_contract.Selection, String)
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_value")
#derive(Debug, Eq)
priv enum ImportedOutputsRequest {
  FetchImportedCatalog(Int32)
  FetchImportedDownload(Int32, Int32, @imported_output_contract.Selection)
  FetchImportedText(Int32, @imported_output_contract.Selection)
  SaveFilteredTable(String, String)
}

///|
#derive(Debug, Eq)
priv enum ImportedOutputsDownloadState {
  DownloadIdle
  DownloadLoading
  DownloadReady
  DownloadUnavailable(String)
}

///|
#external
priv type ImportedOutputDownload
