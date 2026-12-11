// Google Drive upload helper for Claude in Chrome.
// The native file picker can't be driven, so run this in the Drive tab BEFORE clicking upload.
// It keeps Drive's hidden <input type=file> on the page so the file_upload tool can target it.
const o=HTMLInputElement.prototype.click; HTMLInputElement.prototype.click=function(){ if(this.type==='file'){ this.style.cssText='position:fixed;top:0;left:0;z-index:99999;display:block'; if(!this.isConnected) document.body.appendChild(this); return;} return o.call(this);};
