(async()=>{
  const p=new URLSearchParams(location.search);
  const needMic=p.has("mic");
  const needCam=p.has("cam");
  try{
    const s=await navigator.mediaDevices.getUserMedia({audio:needMic,video:needCam});
    s.getTracks().forEach(t=>t.stop());
    chrome.runtime.sendMessage({type:"DX_PERM_OK",mic:needMic,cam:needCam});
    document.getElementById("ico").textContent="✓";
    document.getElementById("ttl").textContent="Permission granted!";
    document.getElementById("msg").textContent="You can close this window.";
    setTimeout(()=>window.close(),800);
  }catch(e){
    chrome.runtime.sendMessage({type:"DX_PERM_ERR",error:e.message,mic:needMic,cam:needCam});
    document.getElementById("ico").textContent="✗";
    document.getElementById("ttl").textContent="Permission denied";
    document.getElementById("msg").textContent=(needMic?"Microphone":"Camera")+" access was blocked. Open Chrome → Settings → Privacy → "+(needMic?"Microphone":"Camera")+" and allow DesignerX.";
    setTimeout(()=>window.close(),4000);
  }
})();
