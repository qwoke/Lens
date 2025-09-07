const overlay=document.getElementById('overlay')
const msg1=document.getElementById('msg1')
const msg2=document.getElementById('msg2')
const inputText=document.getElementById('inputText')
const fontSelect=document.getElementById('fontSelect')
const size=document.getElementById('size')
const preview=document.getElementById('preview')
const fontUpload=document.getElementById('fontUpload')
function show(el){el.style.opacity='1'}
function hide(el){el.style.opacity='0'}
show(msg1)
setTimeout(()=>{hide(msg1);setTimeout(()=>{show(msg2);setTimeout(()=>{hide(msg2);setTimeout(()=>{overlay.style.display='none'},600)},1500)},600)},1500)
function update(){const text=inputText.value||' ';preview.textContent=text;preview.style.fontFamily=fontSelect.value;preview.style.fontSize=size.value+'px'}
inputText.addEventListener('input',update)
fontSelect.addEventListener('change',update)
size.addEventListener('input',update)
preview.addEventListener('input',()=>{inputText.value=preview.textContent})
update()

fontUpload.addEventListener('change',async e=>{
	const files=Array.from(e.target.files||[])
	if(files.length===0) return
	for(const f of files){
		const url=URL.createObjectURL(f)
		const base=(f.name||'uploaded').replace(/\.[^.]+$/,'')
		const name=(base||'uploaded').replace(/[^a-z0-9]/gi,'_')
		const ext=(f.name||'').split('.').pop().toLowerCase()
		const fmt=ext==='woff2'? 'woff2' : ext==='woff'? 'woff' : ext==='ttf'? 'truetype' : ext==='otf'? 'opentype' : ''
		const rule=fmt? `@font-face{font-family:"${name}";src:url(${url}) format("${fmt}");font-weight:normal;font-style:normal;}` : `@font-face{font-family:"${name}";src:url(${url});font-weight:normal;font-style:normal;}`
		const style=document.createElement('style')
		style.textContent=rule
		document.head.appendChild(style)
		const option=document.createElement('option')
		option.value=name
		option.textContent=f.name
		fontSelect.appendChild(option)
		fontSelect.value=name
	}
	update()
})

const googleLinkId='gf-link'
function loadGoogleFont(name){const existing=document.getElementById(googleLinkId)
 if(existing) existing.remove()
 const href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(name.replace(/ /g,'+'))+':wght@400;700&display=swap'
 const link=document.createElement('link')
 link.rel='stylesheet'
 link.id=googleLinkId
 link.href=href
 document.head.appendChild(link)
}

fontSelect.addEventListener('change',()=>{
 const opt=fontSelect.selectedOptions[0]
 const gf=opt&&opt.dataset&&opt.dataset.google
 if(gf){loadGoogleFont(gf);preview.style.fontFamily=gf}
 else{preview.style.fontFamily=fontSelect.value}
})
