const preview=document.querySelector('.shot'),modal=document.querySelector('dialog'),large=modal.querySelector('img'),screenImage=preview.querySelector('img')
document.querySelectorAll('.tabs button').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  screenImage.src=button.dataset.image
  screenImage.alt=button.dataset.title
  preview.setAttribute('aria-label',button.dataset.title)
}))
preview.addEventListener('click',()=>{large.src=screenImage.src;large.alt=screenImage.alt;modal.showModal()})
modal.addEventListener('click',()=>modal.close())
document.querySelector('.lang a:not([aria-current])').addEventListener('click',event=>{event.currentTarget.hash=location.hash})
