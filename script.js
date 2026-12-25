console.log("%cboo!", "color: lime; font-size: 20px; background: black; padding: 4px; border: 1px solid lime;");

// DOM handles

const sparkle = document.getElementById("sparkle");

const projectGallery = document.getElementById("projectGallery")

const netscapeWindow = document.getElementById("netscapeWindow")
const netscapeContent = document.getElementById("netscapeContent")
const netscapeLocation = document.getElementById("netscapeLocation")

const backBtn = document.getElementById("backBtn")
const forwardBtn = document.getElementById("forwardBtn")
const seeLiveLink = document.getElementById("seeLiveLink")
const seeLiveBtn = document.getElementById("seeLiveBtn")
const githubLink = document.getElementById("githubLink")
const githubBtn = document.getElementById("githubBtn")
const devpostLink = document.getElementById("devpostLink")
const devpostBtn = document.getElementById("devpostBtn")

document.getElementById("star1").addEventListener("mousedown", dragMouseDown);
document.getElementById("star2").addEventListener("mousedown", dragMouseDown);

let animationPlaying = false;

let currentProjectIndex = 0;

const backgrounds = [["assets/img/bgs/cobblestone.png", "100px"], ["assets/img/bgs/018prp.gif", "100px"], ["assets/img/bgs/pinkCloth.jpg", "100px"], ["assets/img/bgs/blueSea.jpg", "100px"], ["assets/img/bgs/greenWall.gif", "100px"], ["assets/img/bgs/flowers.avif", "260px"], ["assets/img/bgs/bricks.webp", "300px"], ["assets/img/bgs/purpleDiamond.gif", "200px"], ["assets/img/bgs/brown.gif", "100px"], ["assets/img/bgs/pinkWeird.gif", "100px"]]
let bgIndex = 0
// restore the background the visitor picked last time (localStorage can throw in some private modes)
try {
  const saved = parseInt(localStorage.getItem("bgIndex"), 10)
  if (saved >= 0 && saved < backgrounds.length) bgIndex = saved
} catch (e) {}


document.addEventListener("visibilitychange", (event) => {
  if (document.visibilityState != "visible") {
    document.title = "get back in here"
    document.getElementById("favicon").href = "assets/img/favicons/angryFavicon.svg?v=2"
  } else {
    document.title = "Vidu Widyalankara"
    document.getElementById("favicon").href = "assets/img/favicons/favicon.png?v=2"
  }
});



function triggerAnimation() {
  let nameContainer = document.getElementById("nameContainer")

  if (animationPlaying) {
    return
  }

  animationPlaying = true;


  document.querySelectorAll("#name span").forEach((span, i) =>
    span.style.animation = `nameBounce 0.4s ease-in-out ${i * 0.1}s`
  )
  sparkle.play();


  setTimeout(() => {
    animationPlaying = false

    // empty animation so it can replay later
    document.querySelectorAll("#name span").forEach((span) => {
      span.style.animation = "";
    }
    )

    void nameContainer.offsetWidth; // force a reflow


    // if user still hovering, repeat animation 
    // if (nameContainer.matches(":hover")) {
    //   triggerAnimation()
    // }

  }
    , 1900)


}








// dragging stars
var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
let currentElement;

function dragMouseDown(e) {
  e = e || window.event;
  e.preventDefault();

  currentElement = this
  document.body.classList.add("dragging")

  // get the mouse cursor position at startup:
  pos3 = e.clientX;
  pos4 = e.clientY;
  document.onmouseup = closeDragElement;

  // call a function whenever the cursor moves:
  document.onmousemove = elementDrag;
}


function elementDrag(e) {
  e = e || window.event;
  e.preventDefault();

  // calculate the new cursor position:
  pos1 = pos3 - e.clientX;
  pos2 = pos4 - e.clientY;
  pos3 = e.clientX;
  pos4 = e.clientY;

  // set the element's new position:

  currentElement.style.removeProperty('bottom');

  currentElement.style.top = (currentElement.offsetTop - pos2) + "px";
  if ((currentElement.offsetLeft - pos1) < window.innerWidth - currentElement.width - 13) {
    currentElement.style.left = (currentElement.offsetLeft - pos1) + "px";
  }
}

function closeDragElement() {
  // stop moving when mouse button is released:
  document.body.classList.remove("dragging")
  document.onmouseup = null;
  document.onmousemove = null;
}



// hero headline: hide the | on whichever item starts a line, so a | never leads or trails a line
function updateDescSeparators() {
  const items = document.querySelectorAll("#desc .descItem")
  let prevTop = null
  items.forEach((item) => {
    const top = Math.round(item.getBoundingClientRect().top)
    item.classList.toggle("lineStart", prevTop === null || Math.abs(top - prevTop) > 2)
    prevTop = top
  })
}

const descEl = document.getElementById("desc")
// ResizeObserver also fires when #content goes from display:none to visible after the dial-up intro
new ResizeObserver(updateDescSeparators).observe(descEl)
document.fonts.ready.then(updateDescSeparators)



function setup() {

  // dial up animation
  // fast dial-up when running locally (localhost or opened as a file), full speed on the live site
  const isLocal = ["localhost", "127.0.0.1", ""].includes(location.hostname);
  let dialUpInterval = isLocal ? 50 : 850;

  setTimeout(() => {
    document.getElementById("dialUpGif").src = "assets/img/dialUpGif/frame2.png"
  }, dialUpInterval)

  setTimeout(() => {
    document.getElementById("dialUpGif").src = "assets/img/dialUpGif/frame3.png"
  }, dialUpInterval * 2)

  setTimeout(() => {
    document.getElementById("dialUpGif").src = "assets/img/dialUpGif/frame4.png"
  }, dialUpInterval * 3)

  setTimeout(() => {
    document.getElementById("dialUpGif").src = "assets/img/dialUpGif/frame5.png"
  }, dialUpInterval * 4)

  setTimeout(() => {
    document.getElementById("loading").style.display = "none"
    document.getElementById("content").style.display = "block"
    document.body.style.backgroundImage = `url("${backgrounds[bgIndex][0]}")`
    document.body.style.backgroundSize = backgrounds[bgIndex][1]
    document.body.style.cursor = "url('./assets/img/cursors/whiteCursor.svg') 0 0, auto"
    setupSpeechBubble()
  }, dialUpInterval * 5)



  // load project cards
  projects.forEach((project, i) =>
    projectGallery.innerHTML += `
                                  <div class="col-md-6">
                                    <div class="card" style="background-image: linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url(${project.cover});">
                                      <div class="cardTitleBar" aria-hidden="true" onclick="openNetscape(${i})">
                                        <span>${project.windowTitle}</span>
                                        <div><i></i><i></i><i></i></div>
                                      </div>
                                      <div class="cardInner" role="button" tabindex="0" aria-label="Open project: ${project.title}" onclick="openNetscape(${i})">
                                        <div>
                                          <h2>${project.title}</h2>
                                          <p>
                                          ${project.tech.map((name) => `<span>${name}</span>`).join("<wbr>")}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                    ${project.badge ? `<div class="cardBadge" style="--badge: url('${project.badge}')"><img src="${project.badge}" alt="${project.badgeAlt || 'award badge'}"></div>` : ''}
                                  </div>
                                `
  )

  setupModalScrollLock()
  setupNameAnimation()
  setupResumeDownload()
}

function setupResumeDownload() {
  const resumeLink = document.getElementById("resumeA")
  resumeLink.addEventListener("click", (e) => {
    // fetch() doesn't work on file:// — let the native link handle it
    if (window.location.protocol === "file:") return

    e.preventDefault()
    downloadFile(resumeLink.href, "Vidu_Widyalankara_Resume.pdf")
  })
}

function downloadFile(url, filename) {
  fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error("fetch failed")
      return res.blob()
    })
    .then((blob) => {
      const blobUrl = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = blobUrl
      a.download = filename
      a.click()
      URL.revokeObjectURL(blobUrl)
    })
    .catch(() => {
      const a = document.createElement("a")
      a.href = url
      a.download = filename
      a.click()
    })
}

function setupNameAnimation() {
  const nameContainer = document.getElementById("nameContainer")
  nameContainer.addEventListener("mouseenter", triggerAnimation)
}

function setupModalScrollLock() {
  function preventScrollOutsideContent(e) {
    if (!netscapeContent.contains(e.target)) {
      e.preventDefault()
    }
  }

  netscapeWindow.addEventListener("wheel", preventScrollOutsideContent, { passive: false })
  netscapeWindow.addEventListener("touchmove", preventScrollOutsideContent, { passive: false })
}

function lockPageScroll() {
  document.documentElement.style.overflow = "hidden"
  document.body.style.overflow = "hidden"
}

function unlockPageScroll() {
  document.documentElement.style.overflow = ""
  document.body.style.overflow = ""
}

function setupSpeechBubble() {
  const speech = document.getElementById("speech")
  const container = document.querySelector(".heartContainer")
  if (!speech || !container) return

  let played = false

  function play() {
    if (played) return
    played = true
    window.removeEventListener("scroll", onCheck)
    window.removeEventListener("touchmove", onCheck)
    window.removeEventListener("resize", onCheck)
    speech.classList.add("is-playing")
  }

  function isInView() {
    const rect = container.getBoundingClientRect()
    return rect.bottom > 40 && rect.top < window.innerHeight - 40 && rect.height > 0
  }

  function onCheck() {
    if (isInView()) play()
  }

  window.addEventListener("scroll", onCheck, { passive: true })
  window.addEventListener("touchmove", onCheck, { passive: true })
  window.addEventListener("resize", onCheck)

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      observer.disconnect()
      play()
    }
  }, { threshold: 0, rootMargin: "80px 0px" })

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      observer.observe(container)
      onCheck()
    })
  })
}




function openNetscape(index) {

  // remember which card opened the window (not when navigating with back/forward)
  const wasOpen = netscapeWindow.style.display === "flex"
  if (!wasOpen) {
    lastFocusedCard = document.activeElement && document.activeElement.classList.contains("cardInner") ? document.activeElement : null
  }

  currentProjectIndex = index

  // if current project is last project, disable forward btn
  if (currentProjectIndex == projects.length - 1) {
    backBtn.disabled = false
    backBtn.style.backgroundImage = 'url("assets/img/netscapeWindow/backActive.png")'
    forwardBtn.disabled = true
    forwardBtn.style.backgroundImage = 'url("assets/img/netscapeWindow/forwardDisabled.png")'


    // if current project is first project, disable back btn
  } else if (currentProjectIndex == 0) {
    backBtn.disabled = true
    backBtn.style.backgroundImage = 'url("assets/img/netscapeWindow/backDisabled.png")'
    forwardBtn.disabled = false
    forwardBtn.style.backgroundImage = 'url("assets/img/netscapeWindow/forwardActive.png")'
  }

  // else, enable both
  else {
    forwardBtn.disabled = false
    forwardBtn.style.backgroundImage = 'url("assets/img/netscapeWindow/forwardActive.png")'
    backBtn.disabled = false
    backBtn.style.backgroundImage = 'url("assets/img/netscapeWindow/backActive.png")'
  }


  // set the content and address
  projects.forEach((p, i) => { p.el.hidden = i !== index })
  // the address bar is commented out in index.html right now, so only fill it in if it exists
  if (netscapeLocation) netscapeLocation.innerHTML = projects[index].location

  techUsed.innerHTML = ""
  projects[index].tech.forEach((name) => {
    techUsed.innerHTML += `<span>${name[0]}</span>${name.slice(1)}&nbsp;&nbsp;&nbsp;&nbsp;`
  })


  // set the see live, github, and devpost button links
  if (projects[index].liveSite) {
    seeLiveLink.href = projects[index].liveSite
    seeLiveBtn.disabled = false
    seeLiveBtn.style.filter = "grayscale(0%)"
  } else {
    seeLiveLink.removeAttribute('href')
    seeLiveBtn.disabled = true
    seeLiveBtn.style.filter = "grayscale(100%)"
  }

  if (projects[index].github) {
    githubLink.href = projects[index].github
    githubBtn.disabled = false
    githubBtn.style.filter = "grayscale(0%)"
  } else {
    githubLink.removeAttribute('href')
    githubBtn.disabled = true
    githubBtn.style.filter = "grayscale(100%)"
  }

  if (projects[index].devpost) {
    devpostLink.href = projects[index].devpost
    devpostBtn.disabled = false
    devpostBtn.style.filter = "grayscale(0%)"
  } else {
    devpostLink.removeAttribute('href')
    devpostBtn.disabled = true
    devpostBtn.style.filter = "grayscale(100%)"
  }


  // show the window
  netscapeWindow.style.display = "flex"
  lockPageScroll()
  netscapeContent.scrollTop = 0 // this goes after showing, otherwise it doesn't work 

  // keyboard focus: move into the window when it opens, and don't lose it if the focused button just became disabled
  if (!wasOpen || (document.activeElement && document.activeElement.disabled)) {
    netscapeWindow.focus()
  }
}


// traverse through project gallery controls
function forwardProject() {
  currentProjectIndex += 1
  openNetscape(currentProjectIndex)
}

function backProject() {
  currentProjectIndex -= 1
  openNetscape(currentProjectIndex)
}

function closeWindow() {
  netscapeWindow.style.display = "none"
  unlockPageScroll()
  // hand focus back to the card that opened the window
  if (lastFocusedCard) lastFocusedCard.focus()
}

// keyboard support
let lastFocusedCard = null

document.addEventListener("keydown", (e) => {
  const windowOpen = netscapeWindow.style.display === "flex"

  // Enter/Space on a focused project card opens it
  const card = e.target.closest && e.target.closest(".cardInner")
  if (card && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault()
    card.click()
    return
  }

  if (!windowOpen) return

  if (e.key === "Escape") {
    closeWindow()
    return
  }

  // keep Tab inside the window while it's open
  if (e.key === "Tab") {
    const focusable = [...netscapeWindow.querySelectorAll('button:not([disabled]), a[href]:not([tabindex="-1"]), video[controls]')]
      .filter((el) => el.offsetParent !== null)
    if (focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (e.shiftKey && (document.activeElement === first || document.activeElement === netscapeWindow)) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
    return
  }

  // left/right arrows or a/d move through the project list
  if (e.ctrlKey || e.metaKey || e.altKey) return
  if (e.target.closest && e.target.closest("video, audio, input, textarea, select")) return
  if ((e.key === "ArrowLeft" || e.key.toLowerCase() === "a") && currentProjectIndex > 0) {
    backProject()
  } else if ((e.key === "ArrowRight" || e.key.toLowerCase() === "d") && currentProjectIndex < projects.length - 1) {
    forwardProject()
  }
})

// the see live / github / devpost buttons sit inside <a> tags; on a keyboard press (click with detail 0)
// open the link ourselves so only the button is a tab stop
;[seeLiveBtn, githubBtn, devpostBtn].forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (e.detail === 0) {
      e.preventDefault()
      const link = btn.closest("a")
      if (link && link.href) window.open(link.href, "_blank", "noopener")
    }
  })
})


// heart click function
function changeBG() {
  bgIndex += 1
  bgIndex = bgIndex % backgrounds.length;

  document.body.style.backgroundImage = `url("${backgrounds[bgIndex][0]}")`
  document.body.style.backgroundSize = backgrounds[bgIndex][1]

  try { localStorage.setItem("bgIndex", bgIndex) } catch (e) {}
}


// project content lives in index.html (<article class="project">) so crawlers can read it;
// this just reads each article's data attributes into a list the rest of the script uses
const projects = [...document.querySelectorAll('#netscapeContent > article.project')].map((el) => ({
  el,
  title: el.dataset.title,
  windowTitle: el.dataset.window || el.dataset.title,
  cover: el.dataset.cover,
  location: el.dataset.location,
  liveSite: el.dataset.live,
  github: el.dataset.github,
  devpost: el.dataset.devpost,
  badge: el.dataset.badge,
  badgeAlt: el.dataset.badgeAlt,
  tech: el.dataset.tech.split('|'),
}));

