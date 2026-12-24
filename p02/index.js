const parent=document.getElementById('parent');

parent.addEventListener('click',(e)=>{
    // const child=e.target;
    // const body=document.querySelector('body');
    // body.style.backgroundColor=child.id;
    if(e.target.tagName="button"){
        document.body.style.backgroundColor=e.target.id;
    }
})