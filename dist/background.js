chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:!1}).catch(()=>{});

let windowMode="side";
chrome.storage.local.get("dx_window_mode",r=>{windowMode=r.dx_window_mode||"side"});
chrome.storage.onChanged.addListener(ch=>{ch.dx_window_mode&&(windowMode=ch.dx_window_mode.newValue||"side")});

function sendInjectFloat(tabId){
  chrome.tabs.sendMessage(tabId,{type:"INJECT_FLOAT"},r=>{
    if(chrome.runtime.lastError){
      chrome.scripting.executeScript({target:{tabId},files:["content.js"]},()=>{
        if(!chrome.runtime.lastError)
          setTimeout(()=>chrome.tabs.sendMessage(tabId,{type:"INJECT_FLOAT"},()=>chrome.runtime.lastError),150);
      });
    }
  });
}

chrome.action.onClicked.addListener(t=>{
  if(windowMode==="side"){
    chrome.sidePanel.open({tabId:t.id}).catch(()=>{});
  }else{
    sendInjectFloat(t.id);
  }
});

chrome.runtime.onMessage.addListener((t,o,e)=>{
  var r;
  if(t.type==="CAPTURE_TAB"){
    const a=((r=o.tab)==null?void 0:r.windowId)??chrome.windows.WINDOW_ID_CURRENT;
    return chrome.tabs.captureVisibleTab(a,{format:"jpeg",quality:80},i=>{chrome.runtime.lastError?e({error:chrome.runtime.lastError.message,screenshot:""}):e({screenshot:i})}),!0;
  }
  if(t.type==="OPEN_SIDE_PANEL"){
    t.tabId&&chrome.sidePanel.open({tabId:t.tabId}).catch(()=>{});
    e({ok:!0});
    return !0;
  }
});
