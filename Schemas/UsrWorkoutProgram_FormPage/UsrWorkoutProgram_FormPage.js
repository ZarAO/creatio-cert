define("UsrWorkoutProgram_FormPage", /**SCHEMA_DEPS*/["@creatio-devkit/common"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/(sdk)/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "SaveButton",
				"values": {
					"size": "large",
					"iconPosition": "only-text"
				}
			},
			{
				"operation": "merge",
				"name": "Tabs",
				"values": {
					"styleType": "default",
					"mode": "tab",
					"bodyBackgroundColor": "primary-contrast-500",
					"selectedTabTitleColor": "auto",
					"tabTitleColor": "auto",
					"underlineSelectedTabColor": "auto",
					"headerBackgroundColor": "auto",
					"allowToggleClose": true
				}
			},
			{
				"operation": "merge",
				"name": "Feed",
				"values": {
					"dataSourceName": "PDS",
					"entitySchemaName": "UsrWorkoutProgram"
				}
			},
			{
				"operation": "merge",
				"name": "AttachmentList",
				"values": {
					"columns": [
						{
							"id": "a307323d-a97b-4e39-9ce9-47357ee00387",
							"code": "AttachmentListDS_Name",
							"caption": "#ResourceString(AttachmentListDS_Name)#",
							"dataValueType": 28,
							"width": 200
						}
					]
				}
			},
			{
				"operation": "insert",
				"name": "AddGamesButton",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(AddGamesButton_caption)#",
					"color": "accent",
					"disabled": false,
					"size": "large",
					"iconPosition": "only-text",
					"visible": true,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "UsrAddWorkoutSessionsProcess",
							"processRunType": "ForTheSelectedPage",
							"saveAtProcessStart": true,
							"showNotification": true,
							"recordIdProcessParameterName": "UsrWorkoutProgramId"
						}
					},
					"clickMode": "default"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "UsrTitle",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_UsrTitle_m1i261s",
					"control": "$PDS_UsrTitle_m1i261s",
					"placeholder": "",
					"tooltip": "",
					"readonly": false,
					"multiline": false,
					"labelPosition": "auto"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "UsrCode",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_UsrCode",
					"control": "$PDS_UsrCode",
					"placeholder": "",
					"tooltip": "",
					"readonly": false,
					"multiline": false,
					"labelPosition": "auto"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "UsrWorkoutFrequency",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_UsrWorkoutFrequency",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "above",
					"controlActions": [],
					"listActions": [],
					"tooltip": "",
					"control": "$PDS_UsrWorkoutFrequency",
					"visible": true,
					"readonly": false,
					"placeholder": ""
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "addRecord_cjx6cr7",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(addRecord_cjx6cr7_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "UsrWorkoutFrequency",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "UsrActive",
				"values": {
					"type": "crt.Checkbox",
					"value": true,
					"disabled": false,
					"inversed": false,
					"label": "$Resources.Strings.PDS_UsrActive",
					"ariaLabel": "",
					"labelPosition": "above",
					"tooltip": "",
					"control": "$PDS_UsrActive",
					"visible": true,
					"readonly": false,
					"placeholder": "",
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					}
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "UsrOwner",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_UsrOwner",
					"ariaLabel": "",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"labelPosition": "above",
					"controlActions": [],
					"listActions": [],
					"tooltip": "",
					"control": "$PDS_UsrOwner",
					"visible": true,
					"readonly": false,
					"placeholder": ""
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "addRecord_x40tmh3",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(addRecord_x40tmh3_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "UsrOwner",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "UsrNotes",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 2,
						"row": 3,
						"rowSpan": 3
					},
					"type": "crt.RichTextEditor",
					"label": "$Resources.Strings.PDS_UsrNotes",
					"control": "$PDS_UsrNotes",
					"labelPosition": "above",
					"placeholder": "",
					"tooltip": "",
					"needHandleSave": true,
					"filesStorage": {
						"masterRecordColumnValue": "$Id",
						"entitySchemaName": "SysFile",
						"recordColumnName": "RecordId"
					},
					"visible": true,
					"readonly": false,
					"toolbarDisplayMode": null
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsTabPanel",
				"values": {
					"type": "crt.TabPanel",
					"items": [],
					"mode": "tab",
					"styleType": "default",
					"bodyBackgroundColor": "primary-contrast-500",
					"tabTitleColor": "auto",
					"selectedTabTitleColor": "auto",
					"headerBackgroundColor": "auto",
					"underlineSelectedTabColor": "auto",
					"fitContent": true,
					"allowToggleClose": true
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "TabContainer_pj2pu4v",
				"values": {
					"type": "crt.TabContainer",
					"items": [],
					"caption": "#ResourceString(TabContainer_pj2pu4v_caption)#",
					"iconPosition": "only-text",
					"visible": true
				},
				"parentName": "WorkoutSessionsTabPanel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsDetailGridContainer",
				"values": {
					"type": "crt.GridContainer",
					"items": [],
					"rows": "minmax(32px, max-content)",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"visible": true,
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "transparent",
					"borderRadius": "none",
					"alignItems": "stretch"
				},
				"parentName": "TabContainer_pj2pu4v",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsDetailExpansionPanel",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 2,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "#ResourceString(WorkoutSessionsDetailExpansionPanel_title)#",
					"toggleType": "default",
					"togglePosition": "before",
					"expanded": true,
					"labelColor": "auto",
					"fullWidthHeader": false,
					"titleWidth": 20,
					"padding": {
						"top": "small",
						"bottom": "small",
						"left": "none",
						"right": "none"
					},
					"fitContent": true,
					"visible": true,
					"alignItems": "stretch"
				},
				"parentName": "WorkoutSessionsDetailGridContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_6t3ihib",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 24px)",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": 0
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "WorkoutSessionsDetailExpansionPanel",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "FlexContainer_tuxq5rq",
				"values": {
					"type": "crt.FlexContainer",
					"direction": "row",
					"gap": "none",
					"alignItems": "center",
					"items": [],
					"layoutConfig": {
						"colSpan": 1,
						"column": 1,
						"row": 1,
						"rowSpan": 1
					}
				},
				"parentName": "GridContainer_6t3ihib",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsDataGridAddBtn",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(WorkoutSessionsDataGridAddBtn_caption)#",
					"icon": "add-button-icon",
					"iconPosition": "only-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.CreateRecordRequest",
						"params": {
							"entityName": "UsrWorkoutSession",
							"defaultValues": [
								{
									"attributeName": "UsrWorkoutProgram",
									"value": "$Id"
								}
							]
						}
					}
				},
				"parentName": "FlexContainer_tuxq5rq",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsDataGridRefreshBtn",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(WorkoutSessionsDataGridRefreshBtn_caption)#",
					"icon": "reload-icon",
					"iconPosition": "only-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.LoadDataRequest",
						"params": {
							"config": {
								"loadType": "reload"
							},
							"dataSourceName": "WorkoutSessionsGridDetailDS"
						}
					}
				},
				"parentName": "FlexContainer_tuxq5rq",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsDataGridSettingsBtn",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(WorkoutSessionsDataGridSettingsBtn_caption)#",
					"icon": "actions-button-icon",
					"iconPosition": "only-icon",
					"color": "default",
					"size": "medium",
					"clickMode": "menu",
					"menuItems": []
				},
				"parentName": "FlexContainer_tuxq5rq",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "GridDetailExportDataBtn_8kldtoi",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(GridDetailExportDataBtn_caption)#",
					"icon": "export-button-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.ExportDataGridToExcelRequest",
						"params": {
							"viewName": "WorkoutSessionsDataGrid"
						}
					}
				},
				"parentName": "WorkoutSessionsDataGridSettingsBtn",
				"propertyName": "menuItems",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridDetailImportDataBtn_c8pzyhl",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(GridDetailImportDataBtn_caption)#",
					"icon": "import-button-icon",
					"color": "default",
					"size": "medium",
					"clicked": {
						"request": "crt.ImportDataRequest",
						"params": {
							"entitySchemaName": "UsrWorkoutSession"
						}
					}
				},
				"parentName": "WorkoutSessionsDataGridSettingsBtn",
				"propertyName": "menuItems",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsDataGridSearchFilter",
				"values": {
					"type": "crt.SearchFilter",
					"placeholder": "#ResourceString(WorkoutSessionsDataGridSearchFilter_placeholder)#",
					"iconOnly": true,
					"_filterOptions": {
						"expose": [
							{
								"attribute": "WorkoutSessionsDataGridSearchFilter_WorkoutSessionsGridDetail",
								"converters": [
									{
										"converter": "crt.SearchFilterAttributeConverter",
										"args": [
											"WorkoutSessionsGridDetail"
										]
									}
								]
							}
						],
						"from": [
							"WorkoutSessionsDataGridSearchFilter_SearchValue",
							"WorkoutSessionsDataGridSearchFilter_FilteredColumnsGroups"
						]
					}
				},
				"parentName": "FlexContainer_tuxq5rq",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsDSGridContainer",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": null
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": [],
					"visible": true,
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "transparent",
					"borderRadius": "none",
					"alignItems": "stretch"
				},
				"parentName": "WorkoutSessionsDetailExpansionPanel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsDataGrid",
				"values": {
					"type": "crt.DataGrid",
					"layoutConfig": {
						"colSpan": 2,
						"column": 1,
						"row": 1,
						"rowSpan": 6
					},
					"features": {
						"rows": {
							"selection": {
								"enable": true,
								"multiple": true
							}
						}
					},
					"items": "$WorkoutSessionsGridDetail",
					"primaryColumnName": "WorkoutSessionsGridDetailDS_Id",
					"columns": [
						{
							"id": "42778ec4-168b-241d-8d91-dcc97d9d9a67",
							"code": "WorkoutSessionsGridDetailDS_UsrTrainer",
							"caption": "#ResourceString(WorkoutSessionsGridDetailDS_UsrTrainer)#",
							"dataValueType": 10
						},
						{
							"id": "c9ea5ee3-0ff5-142f-ccb9-6d47138cbffb",
							"code": "WorkoutSessionsGridDetailDS_UsrSessionStatus",
							"caption": "#ResourceString(WorkoutSessionsGridDetailDS_UsrSessionStatus)#",
							"dataValueType": 10
						},
						{
							"id": "56b321f2-2672-401a-a89b-60185a027091",
							"code": "WorkoutSessionsGridDetailDS_UsrWorkoutDate",
							"caption": "#ResourceString(WorkoutSessionsGridDetailDS_UsrWorkoutDate)#",
							"dataValueType": 7
						},
						{
							"id": "2340ffa3-87c3-90df-c187-aac67416262d",
							"code": "WorkoutSessionsGridDetailDS_UsrNumParticipants",
							"caption": "#ResourceString(WorkoutSessionsGridDetailDS_UsrNumParticipants)#",
							"dataValueType": 4
						},
						{
							"id": "6a84aa18-354c-9511-d7e9-08db21f8a929",
							"code": "WorkoutSessionsGridDetailDS_UsrPrice",
							"caption": "#ResourceString(WorkoutSessionsGridDetailDS_UsrPrice)#",
							"dataValueType": 32
						}
					],
					"placeholder": false,
					"activeRow": "$WorkoutSessionsGridDetail_ActiveRow",
					"selectionState": "$WorkoutSessionsGridDetail_SelectionState",
					"_selectionOptions": {
						"attribute": "WorkoutSessionsGridDetail_SelectionState"
					},
					"bulkActions": []
				},
				"parentName": "WorkoutSessionsDSGridContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsGridDetail_AddTagsBulkAction",
				"values": {
					"type": "crt.MenuItem",
					"caption": "Add tag",
					"icon": "tag-icon",
					"clicked": {
						"request": "crt.AddTagsInRecordsRequest",
						"params": {
							"dataSourceName": "WorkoutSessionsGridDetailDS",
							"filters": "$WorkoutSessionsGridDetail | crt.ToCollectionFilters : 'WorkoutSessionsGridDetail' : $WorkoutSessionsGridDetail_SelectionState | crt.SkipIfSelectionEmpty : $WorkoutSessionsGridDetail_SelectionState"
						}
					},
					"items": []
				},
				"parentName": "WorkoutSessionsDataGrid",
				"propertyName": "bulkActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsGridDetail_RemoveTagsBulkAction",
				"values": {
					"type": "crt.MenuItem",
					"caption": "Remove tag",
					"icon": "delete-button-icon",
					"clicked": {
						"request": "crt.RemoveTagsInRecordsRequest",
						"params": {
							"dataSourceName": "WorkoutSessionsGridDetailDS",
							"filters": "$WorkoutSessionsGridDetail | crt.ToCollectionFilters : 'WorkoutSessionsGridDetail' : $WorkoutSessionsGridDetail_SelectionState | crt.SkipIfSelectionEmpty : $WorkoutSessionsGridDetail_SelectionState"
						}
					}
				},
				"parentName": "WorkoutSessionsGridDetail_AddTagsBulkAction",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsGridDetail_ExportToExcelBulkAction",
				"values": {
					"type": "crt.MenuItem",
					"caption": "Export to Excel",
					"icon": "export-button-icon",
					"clicked": {
						"request": "crt.ExportDataGridToExcelRequest",
						"params": {
							"viewName": "WorkoutSessionsDataGrid",
							"filters": "$WorkoutSessionsGridDetail | crt.ToCollectionFilters : 'WorkoutSessionsGridDetail' : $WorkoutSessionsGridDetail_SelectionState | crt.SkipIfSelectionEmpty : $WorkoutSessionsGridDetail_SelectionState"
						}
					}
				},
				"parentName": "WorkoutSessionsDataGrid",
				"propertyName": "bulkActions",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsGridDetail_MergeBulkAction",
				"values": {
					"type": "crt.MenuItem",
					"caption": "Merge",
					"icon": "merge-icon",
					"clicked": {
						"request": "crt.MergeRecordsRequest",
						"params": {
							"dataSourceName": "WorkoutSessionsGridDetailDS",
							"selectionState": "$WorkoutSessionsGridDetail_SelectionState"
						}
					}
				},
				"parentName": "WorkoutSessionsDataGrid",
				"propertyName": "bulkActions",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "WorkoutSessionsGridDetail_DeleteBulkAction",
				"values": {
					"type": "crt.MenuItem",
					"caption": "Delete",
					"icon": "delete-button-icon",
					"clicked": {
						"request": "crt.DeleteRecordsRequest",
						"params": {
							"dataSourceName": "WorkoutSessionsGridDetailDS",
							"filters": "$WorkoutSessionsGridDetail | crt.ToCollectionFilters : 'WorkoutSessionsGridDetail' : $WorkoutSessionsGridDetail_SelectionState | crt.SkipIfSelectionEmpty : $WorkoutSessionsGridDetail_SelectionState"
						}
					}
				},
				"parentName": "WorkoutSessionsDataGrid",
				"propertyName": "bulkActions",
				"index": 3
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfigDiff: /**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"attributes"
				],
				"values": {
					"OnServerMsgSent": {},
					"PDS_UsrTitle_m1i261s": {
						"modelConfig": {
							"path": "PDS.UsrTitle"
						}
					},
					"PDS_UsrActive": {
						"modelConfig": {
							"path": "PDS.UsrActive"
						}
					},
					"PDS_UsrWorkoutFrequency": {
						"modelConfig": {
							"path": "PDS.UsrWorkoutFrequency"
						}
					},
					"PDS_UsrWorkoutFrequency_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_UsrNotes": {
						"modelConfig": {
							"path": "PDS.UsrNotes"
						}
					},
					"PDS_UsrOwner": {
						"modelConfig": {
							"path": "PDS.UsrOwner"
						}
					},
					"PDS_UsrOwner_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_UsrCode": {
						"modelConfig": {
							"path": "PDS.UsrCode"
						}
					},
					"WorkoutSessionsGridDetail": {
						"isCollection": true,
						"modelConfig": {
							"path": "WorkoutSessionsGridDetailDS",
							"filterAttributes": [
								{
									"name": "WorkoutSessionsDataGridSearchFilter_WorkoutSessionsGridDetail",
									"loadOnChange": true
								}
							]
						},
						"viewModelConfig": {
							"attributes": {
								"WorkoutSessionsGridDetailDS_UsrTrainer": {
									"modelConfig": {
										"path": "WorkoutSessionsGridDetailDS.UsrTrainer"
									}
								},
								"WorkoutSessionsGridDetailDS_UsrSessionStatus": {
									"modelConfig": {
										"path": "WorkoutSessionsGridDetailDS.UsrSessionStatus"
									}
								},
								"WorkoutSessionsGridDetailDS_UsrWorkoutDate": {
									"modelConfig": {
										"path": "WorkoutSessionsGridDetailDS.UsrWorkoutDate"
									}
								},
								"WorkoutSessionsGridDetailDS_UsrNumParticipants": {
									"modelConfig": {
										"path": "WorkoutSessionsGridDetailDS.UsrNumParticipants"
									}
								},
								"WorkoutSessionsGridDetailDS_UsrPrice": {
									"modelConfig": {
										"path": "WorkoutSessionsGridDetailDS.UsrPrice"
									}
								},
								"WorkoutSessionsGridDetailDS_Id": {
									"modelConfig": {
										"path": "WorkoutSessionsGridDetailDS.Id"
									}
								}
							}
						}
					}
				}
			},
			{
				"operation": "merge",
				"path": [
					"attributes",
					"Id",
					"modelConfig"
				],
				"values": {
					"path": "PDS.Id"
				}
			}
		]/**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/,
		modelConfigDiff: /**SCHEMA_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [],
				"values": {
					"primaryDataSourceName": "PDS",
					"dependencies": {
						"WorkoutSessionsGridDetailDS": [
							{
								"attributePath": "UsrWorkoutProgram",
								"relationPath": "PDS.Id"
							}
						]
					}
				}
			},
			{
				"operation": "merge",
				"path": [
					"dataSources"
				],
				"values": {
					"PDS": {
						"type": "crt.EntityDataSource",
						"config": {
							"entitySchemaName": "UsrWorkoutProgram"
						},
						"scope": "page"
					},
					"WorkoutSessionsGridDetailDS": {
						"type": "crt.EntityDataSource",
						"scope": "viewElement",
						"config": {
							"entitySchemaName": "UsrWorkoutSession",
							"attributes": {
								"UsrTrainer": {
									"path": "UsrTrainer"
								},
								"UsrSessionStatus": {
									"path": "UsrSessionStatus"
								},
								"UsrWorkoutDate": {
									"path": "UsrWorkoutDate"
								},
								"UsrNumParticipants": {
									"path": "UsrNumParticipants"
								},
								"UsrPrice": {
									"path": "UsrPrice"
								}
							}
						}
					}
				}
			}
		]/**SCHEMA_MODEL_CONFIG_DIFF*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				request: "crt.SaveRecordRequest",
				handler: async (request, next) => {
					const DAILY_WORKOUT_FREQUENCY_ID = "88f4e729-144a-4fae-bdce-ea9ea9bb6cca";
					const isActive = await request.$context.PDS_UsrActive;
					const workoutFrequency = await request.$context.PDS_UsrWorkoutFrequency;
					const workoutFrequencyId = workoutFrequency?.value;

					if (!isActive || workoutFrequencyId !== DAILY_WORKOUT_FREQUENCY_ID) {
						return next?.handle(request);
					}

					const getMaxDailyWorkoutPrograms = async () => {
						const sysSettingsService = new sdk.SysSettingsService();
						const setting = await sysSettingsService.getByCode("MaxNumOfActiveDailyWorkoutPrograms");
						return setting?.value;
					};

					const getActiveDailyWorkoutProgramsCount = async (currentWorkoutProgramId) => {
						const workoutProgramModel = await sdk.Model.create("UsrWorkoutProgram");

						const filters = new sdk.FilterGroup();
						await filters.addSchemaColumnFilterWithParameter(sdk.ComparisonType.Equal, "UsrActive", true);
						await filters.addSchemaColumnFilterWithParameter(
							sdk.ComparisonType.Equal,
							"UsrWorkoutFrequency",
							DAILY_WORKOUT_FREQUENCY_ID
						);
						await filters.addSchemaColumnFilterWithParameter(
							sdk.ComparisonType.Not_equal,
							"Id",
							currentWorkoutProgramId
						);

						const workoutPrograms = await workoutProgramModel.load({
							attributes: ["Id"],
							parameters: [{
								type: sdk.ModelParameterType.Filter,
								value: filters
							}]
						});

						return workoutPrograms.length;
					};

					const maxActiveDailyPrograms = await getMaxDailyWorkoutPrograms();

					const currentWorkoutProgramId = await request.$context.Id;
					const activeDailyProgramsCount = await getActiveDailyWorkoutProgramsCount(currentWorkoutProgramId);
					if (activeDailyProgramsCount >= maxActiveDailyPrograms) {
						await request.$context.executeRequest({
							type: "crt.NotificationRequest",
							message: `No more than ${maxActiveDailyPrograms} daily workout programs can be active at a time.`
						});
						return false;
					}

					return next?.handle(request);
				}
			},
			{
				request: "crt.HandleViewModelInitRequest",
				handler: async (request, next) => {
					await next?.handle(request);
				
					request.$context.OnServerMsgSent = async function(event, message) {
						if (message?.Header?.Sender !== "UsrWorkoutSessionsAdded") {
							return;
						}
					
						let body = {};
						try {
							body = JSON.parse(message.Body);
						} catch (e) {
							console.warn("Could not parse message.Body")
							return;
						}
					
						const currentWorkoutProgramId = await this.Id;
					
						if ( body?.WorkoutProgramId?.toLowerCase() !== currentWorkoutProgramId?.toLowerCase() ) {
							console.warn("Workout program ids do not match");
							return;
						}
					
						await request.$context.executeRequest({
							type: "crt.LoadDataRequest",
							$context: request.$context,
							scope: request.scopes,
							config: {
								loadType: "reload",
								useLastLoadParameters: true
							},
							dataSourceName: "WorkoutSessionsGridDetailDS"
						});
					};
				
					Terrasoft.ServerChannel.on(
						Terrasoft.EventName.ON_MESSAGE,
						await request.$context.OnServerMsgSent,
						request.$context
					);
				}
			},
			{
				request: "crt.HandleViewModelDestroyRequest",
				handler: async (request, next) => {
					if (request.$context.OnServerMsgSent) {
						Terrasoft.ServerChannel.un(
							Terrasoft.EventName.ON_MESSAGE,
							await request.$context.OnServerMsgSent,
							request.$context
						);
					}
				
					return next?.handle(request);
				}
			}
		]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});