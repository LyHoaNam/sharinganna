chrome.action.onClicked.addListener(e=>{chrome.sidePanel.open({windowId:e.windowId})});chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:!0}).catch(e=>console.error(e));
