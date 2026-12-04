/*
MIT License
Copyright (c) 2018-2026 Cybozu
https://github.com/kintone/SAMPLE-Table-row-count-plug-in/blob/master/LICENSE
*/

(function(PLUGIN_ID) {
    'use strict';

    // Get configuration settings
    const CONF = kintone.plugin.app.getConfig(PLUGIN_ID);

    function addOption(select, value, text) {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = text;
        select.appendChild(option);
    }

    async function setDropDown() {
        try {
            // Retrieve field and layout information
            const [fields, layout] = await Promise.all([
                kintone.app.getFormFields(),
                kintone.app.getFormLayout()
            ]);

            const tableDropDown = document.getElementById('select_table_field');
            const numberDropDown = document.getElementById('select_number_field');

            // Add fields in form layout order
            function addFields(layoutItems) {
                for (const item of layoutItems) {
                    switch (item.type) {
                        case 'SUBTABLE':
                            addOption(tableDropDown, item.code, item.code);
                            break;
                        case 'ROW':
                            for (const layoutField of item.fields) {
                                const field = fields[layoutField.code];
                                if (field && field.type === 'NUMBER' &&
                                    typeof field.lookup === 'undefined') {
                                    addOption(numberDropDown, field.code, field.label);
                                }
                            }
                            break;
                        case 'GROUP':
                            addFields(item.layout);
                            break;
                        default:
                            break;
                    }
                }
            }

            addFields(layout);

            // Set default values
            if (CONF.table_row) {
                tableDropDown.value = CONF.table_row;
            }
            if (CONF.row_count) {
                numberDropDown.value = CONF.row_count;
            }
        } catch (error) {
            console.error(error);
            alert('Failed to retrieve fields information');
        }
    }

    function init() {
        // Set dropdown list
        setDropDown();

        // Set input values when 'Save' button is clicked
        document.getElementById('check-plugin-submit').addEventListener('click', function() {
            const tableRow = document.getElementById('select_table_field').value;
            const rowCount = document.getElementById('select_number_field').value;

            // Check required fields
            if (!tableRow || !rowCount) {
                alert('Please set required field(s)');
                return;
            }

            const config = {
                table_row: tableRow,
                row_count: rowCount
            };

            kintone.plugin.app.setConfig(config);
        });

        // Process when 'Cancel' is clicked
        document.getElementById('check-plugin-cancel').addEventListener('click', function() {
            history.back();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})(kintone.$PLUGIN_ID);
