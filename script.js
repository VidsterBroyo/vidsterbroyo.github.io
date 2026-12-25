console.log("%cboo!", "color: lime; font-size: 20px; background: black; padding: 4px; border: 1px solid lime;");

// DOM handles

const sparkle = document.getElementById("sparkle");

const projectGallery = document.getElementById("projectGallery")

const netscapeWindow = document.getElementById("netscapeWindow")
const netscapeContent = document.getElementById("netscapeContent")
const netscapeLocation = document.getElementById("netscapeLocation")
const netscapeTitle = document.getElementById("netscapeTitle")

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

const backgrounds = [["assets/img/bgs/cobblestone.png", "100px"], ["assets/img/bgs/018prp.gif", "100px"], ["assets/img/bgs/pinkCloth.jpg", "100px"], ["assets/img/bgs/blueSea.jpg", "100px"], ["assets/img/bgs/flowers.avif", "260px"], ["assets/img/bgs/bricks.webp", "300px"], ["assets/img/bgs/pinkWeird.gif", "100px"], ["assets/img/bgs/green.gif", "128px"], ["assets/img/bgs/hart.jpg", "65px"], ["assets/img/bgs/windows.jpg", "cover", "fixed", "desktopOnly"]]
let bgIndex = 0

// phones: tile patterns are drawn at half size (they were being enlarged 2-3x by the high-density screen and looked blurry),
// and the big photo wallpaper is skipped
const mobileQuery = window.matchMedia("(max-width: 650px)")
const MOBILE_TILE_SCALE = 0.5
const backgroundAllowed = (i) => !(backgrounds[i][3] === "desktopOnly" && mobileQuery.matches)
// restore the background the visitor picked last time (localStorage can throw in some private modes)
try {
  const saved = parseInt(localStorage.getItem("bgIndex"), 10)
  if (saved >= 0 && saved < backgrounds.length) bgIndex = saved
} catch (e) {}
if (!backgroundAllowed(bgIndex)) bgIndex = 0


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

  // warm the remaining dial-up frames so they swap instantly instead of flickering
  for (let i = 2; i <= 5; i++) new Image().src = `assets/img/dialUpGif/frame${i}.png`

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
    applyBackground()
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
}

// start as soon as the HTML is parsed, instead of waiting for every image/font/third-party script (body onload)
// (this script is deferred, so it runs while readyState is "interactive", before DOMContentLoaded fires; the listener then
// runs after the whole file has been evaluated, so the consts further down are initialised)
if (document.readyState === "complete") setup()
else document.addEventListener("DOMContentLoaded", setup)

function setupNameAnimation() {
  const nameContainer = document.getElementById("nameContainer")
  nameContainer.addEventListener("mouseenter", triggerAnimation)
}

function setupModalScrollLock() {
  function preventScrollOutsideContent(e) {
    // the content area and the (horizontally scrollable) tech list are allowed to scroll
    if (!netscapeContent.contains(e.target) && !techUsed.contains(e.target)) {
      e.preventDefault()
    }
  }

  // a regular mouse wheel only scrolls vertically, so turn it into sideways scrolling over the tech list
  techUsed.addEventListener("wheel", (e) => {
    if (techUsed.scrollWidth <= techUsed.clientWidth) return
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault()
      techUsed.scrollLeft += e.deltaY
    }
  }, { passive: false })

  netscapeWindow.addEventListener("wheel", preventScrollOutsideContent, { passive: false })
  netscapeWindow.addEventListener("touchmove", preventScrollOutsideContent, { passive: false })
}

function lockPageScroll() {
  document.documentElement.style.overflow = "hidden"
  document.body.style.overflow = "hidden"
  document.body.classList.add("modalOpen")
}

function unlockPageScroll() {
  document.documentElement.style.overflow = ""
  document.body.style.overflow = ""
  document.body.classList.remove("modalOpen")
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

  netscapeTitle.textContent = projects[index].windowTitle // same filename as the tile's title bar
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


// paints the current background; "fixed" entries are full-photo wallpapers (one copy, centred, no repeat),
// the rest are repeating tiles that use the page's default offset
function applyBackground() {
  const [url, size, attachment] = backgrounds[bgIndex]
  const wallpaper = attachment === "fixed"
  const style = document.body.style
  style.backgroundImage = `url("${url}")`
  style.backgroundSize = mobileQuery.matches && /px$/.test(size) ? `${parseFloat(size) * MOBILE_TILE_SCALE}px` : size
  style.backgroundAttachment = attachment || "scroll"
  style.backgroundRepeat = wallpaper ? "no-repeat" : ""
  style.backgroundPosition = wallpaper ? "center" : ""
}

// once the page has finished loading, quietly fetch every background (about 300KB in total) while the browser is idle,
// so switching with the heart never waits on a download
function preloadBackgrounds() {
  backgrounds.forEach(([url], i) => { if (backgroundAllowed(i)) new Image().src = url })
}

window.addEventListener("load", () => {
  if ("requestIdleCallback" in window) requestIdleCallback(preloadBackgrounds, { timeout: 5000 })
  else setTimeout(preloadBackgrounds, 2000)
})

function onBreakpointChange() {
  if (!backgroundAllowed(bgIndex)) bgIndex = 0
  if (document.getElementById("content").style.display === "block") applyBackground()
}
// older Safari only has the deprecated addListener
if (mobileQuery.addEventListener) mobileQuery.addEventListener("change", onBreakpointChange)
else mobileQuery.addListener(onBreakpointChange)

// heart click function
// shift+click goes backwards through the cycle
function changeBG(e) {
  const step = e && e.shiftKey ? -1 : 1
  do {
    bgIndex = (bgIndex + step + backgrounds.length) % backgrounds.length
  } while (!backgroundAllowed(bgIndex))

  applyBackground()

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



// custom Win98 scrollbars with arrow buttons, for the page and for the Netscape window's content.
// macOS Chrome won't draw arrows on a styled native scrollbar, so on desktop pointer devices the native bars are
// hidden (see html.customScroll in style.css) and rebuilt here. touch devices keep their normal scrolling, and
// wheel/keyboard scrolling is untouched since the real scrolling element still does all the scrolling
;(function () {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return

  const root = document.documentElement
  root.classList.add("customScroll")

  // el = the element that actually scrolls (the page scrolls via <html>), host = where the bar gets added
  function makeScrollbar({ el, host, id, getY, setY, scrollTarget, onLayout }) {
    const bar = document.createElement("div")
    bar.className = "winScroll"
    if (id) bar.id = id
    bar.setAttribute("aria-hidden", "true")
    bar.hidden = true
    bar.innerHTML = '<div class="wsBtn up"></div><div class="wsTrack"><div class="wsThumb"></div></div><div class="wsBtn down"></div>'
    host.appendChild(bar)

    const [upBtn, track, downBtn] = bar.children
    const thumb = track.firstElementChild

    function update() {
      if (onLayout) onLayout(bar)
      const max = el.scrollHeight - el.clientHeight
      bar.hidden = max <= 1 // nothing to scroll (also true while the element is hidden / dial-up is up)
      if (bar.hidden) return
      const trackH = track.clientHeight
      const thumbH = Math.max(30, Math.round(trackH * el.clientHeight / el.scrollHeight))
      thumb.style.height = thumbH + "px"
      thumb.style.top = Math.round((getY() / max) * (trackH - thumbH)) + "px"
    }

    // arrow buttons: step on press, then keep scrolling while held
    let holdTimer, holdInterval
    function stopHold() {
      clearTimeout(holdTimer)
      clearInterval(holdInterval)
    }
    function startHold(dir) {
      stopHold()
      setY(getY() + dir * 40)
      holdTimer = setTimeout(() => {
        holdInterval = setInterval(() => setY(getY() + dir * 16), 16)
      }, 350)
    }
    ;[[upBtn, -1], [downBtn, 1]].forEach(([btn, dir]) => {
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault()
        btn.setPointerCapture(e.pointerId)
        startHold(dir)
      })
      btn.addEventListener("pointerup", stopHold)
      btn.addEventListener("pointercancel", stopHold)
    })

    // clicking the empty track pages up/down
    track.addEventListener("pointerdown", (e) => {
      if (e.target !== track) return
      e.preventDefault()
      const dir = e.clientY < thumb.getBoundingClientRect().top ? -1 : 1
      setY(getY() + dir * el.clientHeight * 0.9)
    })

    // dragging the handle
    let dragStartY, dragStartScroll
    thumb.addEventListener("pointerdown", (e) => {
      e.preventDefault()
      thumb.setPointerCapture(e.pointerId)
      thumb.classList.add("dragging")
      dragStartY = e.clientY
      dragStartScroll = getY()
    })
    thumb.addEventListener("pointermove", (e) => {
      if (!thumb.classList.contains("dragging")) return
      const range = track.clientHeight - thumb.offsetHeight
      if (range <= 0) return
      setY(dragStartScroll + ((e.clientY - dragStartY) / range) * (el.scrollHeight - el.clientHeight))
    })
    const endDrag = () => thumb.classList.remove("dragging")
    thumb.addEventListener("pointerup", endDrag)
    thumb.addEventListener("pointercancel", endDrag)

    scrollTarget.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    window.addEventListener("load", update)
    return update
  }

  // the page
  const updatePage = makeScrollbar({
    el: root,
    host: document.body,
    id: "winScroll",
    getY: () => window.scrollY,
    // jump without the page's smooth-scroll animation. {behavior: "instant"} throws in browsers that don't know that
    // value (older Safari), so switch the CSS behavior off for the jump instead
    setY: (top) => {
      root.style.scrollBehavior = "auto"
      window.scrollTo(0, top)
      root.style.scrollBehavior = ""
    },
    scrollTarget: window,
  })
  new ResizeObserver(updatePage).observe(document.body)
  updatePage()

  // the Netscape window's content (the bar overlays its right edge, below the toolbar)
  const nsContent = document.getElementById("netscapeContent")
  if (nsContent) {
    const updateNs = makeScrollbar({
      el: nsContent,
      host: netscapeWindow,
      id: "netscapeScroll",
      getY: () => nsContent.scrollTop,
      setY: (top) => { nsContent.scrollTop = top },
      scrollTarget: nsContent,
      onLayout: (bar) => { bar.style.top = nsContent.offsetTop + "px" },
    })
    // its height changes when the window opens/resizes, when the shown project changes, and as images load
    new ResizeObserver(updateNs).observe(nsContent)
    new MutationObserver(updateNs).observe(nsContent, { subtree: true, childList: true, attributes: true, attributeFilter: ["hidden", "style", "class"] })
    nsContent.addEventListener("load", updateNs, true)
    updateNs()
  }
})()
