sap.ui.define([
    "sap/ui/core/util/MockServer",
    "sap/base/util/UriParameters"
], function (MockServer, UriParameters) {
    "use strict";

    return {
        init: function () {
            // create mock server
            var oMockServer = new MockServer({
                rootUri: "/here/goes/your/serviceurl/"
            });

            var oUriParameters = UriParameters.fromQuery(window.location.search);

            // configure mock server with a delay
            MockServer.config({
                autoRespond: true,
                autoRespondAfter: oUriParameters.get("serverDelay") || 500
            });

            // simulate OData service metadata and data
            var sPath = sap.ui.require.toUrl("student/com/sap/training/advancedsapui5/listdetail/localService");
            oMockServer.simulate(sPath + "/metadata.xml", sPath + "/data");

            // start the mock server
            oMockServer.start();
        }
    };
});
