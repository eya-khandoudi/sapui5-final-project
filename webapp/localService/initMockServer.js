sap.ui.define([
    "student/com/sap/training/advancedsapui5/listdetail/localService/mockserver"
], function (mockserver) {
    "use strict";

    // initialize the mock server
    mockserver.init();

    // initialize the embedded component support
    sap.ui.require(["sap/ui/core/ComponentSupport"]);
});
