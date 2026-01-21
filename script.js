const tl = gsap.timeline();
tl.from("#card", {y: 100});
tl.from("#image", {opacity: 0, y: 20})
tl.from("#name", {opacity: 0 })
tl.from("#age", {opacity: 0, x: 100 })
tl.from("#place", {opacity: 0 })
tl.from("#content", {opacity: 0, y: 10})


