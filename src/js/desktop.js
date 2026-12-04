/*
 * This sample code counts the number of rows you have in your table,
 * and places that number in a given field, when you save your record data.
 * Copyright (c) 2018-2026 Cybozu
 *
 * Licensed under the MIT License
 */
(function(PLUGIN_ID) {
    'use strict';

    // Get plug-in configuration settings
    const CONFIG = kintone.plugin.app.getConfig(PLUGIN_ID);
    // Get each setting
    if (!CONFIG) {
        return false;
    }

    const TABLEROWS = CONFIG.table_row; // Field code of the table
    const ROWCOUNT = CONFIG.row_count; // Field code of the number field

    // The event triggers when the save button is clicked on the record create or edit page
    kintone.events.on(["app.record.create.submit", "app.record.edit.submit"], function(eventobj) {
        // Count the number of rows in the table
        const num_of_rows = eventobj.record[TABLEROWS].value.length;

        // Set a new value in a field, listed in the event object
        eventobj.record[ROWCOUNT].value = num_of_rows;

        // Return the event object, so that Kintone will use this new data
        return eventobj;
    });
})(kintone.$PLUGIN_ID);
