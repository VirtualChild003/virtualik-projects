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

const movie=document.querySelector('#video video')
const chapters=[...document.querySelectorAll('button[data-seek]')]
for(const link of chapters)link.addEventListener('click',()=>{
  const seek=()=>{movie.currentTime=Number(link.dataset.seek);movie.play().catch(()=>{})}
  if(movie.readyState) seek()
  else{movie.addEventListener('loadedmetadata',seek,{once:true});movie.load()}
  movie.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
})
movie.addEventListener('timeupdate',()=>{
  const active=chapters.filter(x=>+x.dataset.seek<=movie.currentTime).pop()
  for (const link of chapters) {
    if(link===active)link.setAttribute('aria-current','true')
    else link.removeAttribute('aria-current')
  }
})
