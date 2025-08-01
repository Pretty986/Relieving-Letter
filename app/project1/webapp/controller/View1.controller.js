sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";
    return Controller.extend("project1.controller.View1", {
        onInit: function () {
            // Example data
            var aRelievingletter = [];
            for (var i = 1; i <= 20; i++) {
                aRelievingletter.push({
                    PSNumber: "PS" + i,
                    Name: "Name " + i,
                    SeparationDate: "2025-07-22",
                    PersonalEmailID: "user" + i + "@email.com",
                    RLType: "Type" + ((i % 3) + 1),
                    LetterGeneration: "Generated",
                    Letterview: "View",
                    LetterTrigger: "Trigger",
                    DMSTrigger: "DMS"
                });
            }

            var oModel = new JSONModel({
                Relievingletter: aRelievingletter,
                PaginatedRelievingletter: [],
                CurrentPage: 1,
                PageSize: 8,
                TotalPages: Math.ceil(aRelievingletter.length / 8),
                PrevEnabled: false,
                NextEnabled: true,
                PageNumbers: [],
                CurrentPageRecords: 0 // For record count display
            });
            this.getView().setModel(oModel);
            this._updatePaginatedData();
        },

        _updatePaginatedData: function () {
            var oModel = this.getView().getModel();
            var aData = oModel.getProperty("/Relievingletter");
            var iPageSize = oModel.getProperty("/PageSize");
            var iCurrentPage = oModel.getProperty("/CurrentPage");
            var iTotalPages = Math.ceil(aData.length / iPageSize);

            var iStart = (iCurrentPage - 1) * iPageSize;
            var iEnd = iStart + iPageSize;
            var aPaginated = aData.slice(iStart, iEnd);
            oModel.setProperty("/PaginatedRelievingletter", aPaginated);
            oModel.setProperty("/TotalPages", iTotalPages);
            oModel.setProperty("/PrevEnabled", iCurrentPage > 1);
            oModel.setProperty("/NextEnabled", iCurrentPage < iTotalPages);

            // Dynamically create page numbers array
            var aPageNumbers = [];
            for (var p = 1; p <= iTotalPages; p++) {
                aPageNumbers.push({ page: p });
            }
            oModel.setProperty("/PageNumbers", aPageNumbers);

            // Set record count for current page
            oModel.setProperty("/CurrentPageRecords", aPaginated.length);
        },

        onPrevPage: function () {
            var oModel = this.getView().getModel();
            var iCurrentPage = oModel.getProperty("/CurrentPage");
            if (iCurrentPage > 1) {
                oModel.setProperty("/CurrentPage", iCurrentPage - 1);
                this._updatePaginatedData();
            }
        },

        onNextPage: function () {
            var oModel = this.getView().getModel();
            var iCurrentPage = oModel.getProperty("/CurrentPage");
            var iTotalPages = oModel.getProperty("/TotalPages");
            if (iCurrentPage < iTotalPages) {
                oModel.setProperty("/CurrentPage", iCurrentPage + 1);
                this._updatePaginatedData();
            }
        },

        onPageSelect: function (oEvent) {
            var iPage = oEvent.getSource().getText();
            var oModel = this.getView().getModel();
            oModel.setProperty("/CurrentPage", parseInt(iPage, 10));
            this._updatePaginatedData();
        },

        onSelectAll: function (oEvent) {
            var bSelected = oEvent.getParameter("selected");
            var oTable = this.byId("psLetterTable");
            var aItems = oTable.getItems();

            aItems.forEach(function (oItem) {
                var oCheckBox = oItem.getCells()[0];
                oCheckBox.setSelected(bSelected);
            });
        }
    });
});