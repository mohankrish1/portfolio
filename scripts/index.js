/*===== MENU SHOW =====*/ 
const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle','nav-menu')

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav-link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show')
}

/*==================== TAB NAVIGATION ====================*/
const sections = document.querySelectorAll('.tab-section')

function activateSection(targetId){
    sections.forEach(section =>{
        section.classList.toggle('active', section.id === targetId)
    })

    navLink.forEach(link =>{
        link.classList.toggle('active', link.dataset.target === targetId)
    })
}

navLink.forEach(link =>{
    const hash = link.getAttribute('href')
    if(!hash || !hash.startsWith('#')) return
    const targetId = hash.replace('#','')
    link.dataset.target = targetId
    link.addEventListener('click', (event)=>{
        event.preventDefault()
        activateSection(targetId)
        linkAction()
    })
})

activateSection('home')
