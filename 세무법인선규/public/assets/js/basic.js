let lenis;
let lenisRafId;

function initLenis() {

    if (!lenis && window.innerWidth > 1240) {
        lenis = new Lenis({
            duration: 1.0,
            infinite: false,
            gestureOrientation: "vertical",
            normalizeWheel: false,
            smoothTouch: true,

        });

        function raf(time) {
            lenis.raf(time);
            lenisRafId = requestAnimationFrame(raf);
        }

        lenisRafId = requestAnimationFrame(raf);

    }
}

function destroyLenis() {

    if (lenis) {
        cancelAnimationFrame(lenisRafId);
        lenis.destroy();
        lenis = null;
        lenisRafId = null;

    }
}

initLenis();

window.addEventListener("resize", () => {
    if (window.innerWidth > 1240) {
        initLenis();
    } else {
        destroyLenis();
    }
});

$(document).ready(function () {

    $("select").niceSelect();
    $('.nice-select .list').attr('data-lenis-prevent', '');

    $('textarea').on('input', function () {
        const el = this;
        if (el.scrollHeight > el.clientHeight) {
            $(el).attr('data-lenis-prevent', '');
        } else {
            $(el).removeAttr('data-lenis-prevent');
        }
    });

    const $viewTopShare = $(".view_top .share_box > .btn");
    const $viewTop$shareBox = $(".view_top .share_box");

    function updateShareBtn() {
        if (window.innerWidth > 1240) {
            $viewTopShare.removeClass("on");
        }
    }

    $viewTopShare.on("click", function (e) {
        if (window.innerWidth > 1240) return;
        e.stopPropagation();
        $(this).toggleClass("on");
    });

    $(document).on("click", function (e) {
        if (window.innerWidth > 1240) return;

        if ($(e.target).closest($viewTop$shareBox).length) return;

        $viewTopShare.removeClass("on");
    });

    $(window).on("resize", function () {
        updateShareBtn();
    });

    updateShareBtn();

    var scrollingElement = document.scrollingElement;
    var scrollWidth = window.innerWidth - scrollingElement.clientWidth;
    var root = document.querySelector(':root');
    let styles = getComputedStyle(root);
    styles.getPropertyValue('--scroll-width');
    root.style.setProperty('--scroll-width', scrollWidth + 'px');

    if ($('.form_box .inp input').length) {
        $('.form_box .inp input, .form_box textarea').on('input blur', function () {
            const $input = $(this);
            const hasValue = $input.val().trim() !== '';
            const $placeholder = $input.next('.placeholder');

            if (hasValue) {
                $placeholder.css('opacity', 0);
            } else if (!$input.is(':focus')) {
                $placeholder.css('opacity', 1);
            }
        });
    }

    $(document).on('click', '.form_box .nice-select .option:not(.disabled)', function () {
        const $niceSelect = $(this).closest('.nice-select');
        const selectedText = $(this).text().trim();
        if (selectedText && selectedText !== '선택') {
            $niceSelect.find('.current').css('opacity', 1);
        } else {
            $niceSelect.find('.current').css('opacity', 0);
        }
    });
    $('.form_box select').on('change', function () {
        const $wrap = $(this).closest('.select');
        if ($(this).val()) {
            $wrap.find('.placeholder').css('opacity', 0);
        } else {
            $wrap.find('.placeholder').css('opacity', 1);
        }
    });

    $('.sub_nav button').on('click', function () {
        $('.sub_nav button').not($(this)).removeClass('open')
        $(this).toggleClass('open')
    })

    $(".over_modal").click(function (e) {
        var target = e.target;
        if ($(target).hasClass("scroll_box") || $(target).hasClass("over_modal")) {
            overModalClose();
            if (lenis) lenis.start();
        }
    });

    $(".modal").click(function (e) {
        var target = e.target;
        if ($(target).hasClass("scroll_box") || $(target).hasClass("modal")) {
            modalClose();
            if (lenis) lenis.start();
        }
    });

    const options = {
        root: null,
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target;
            if (entry.isIntersecting) {
                video.play().catch(() => {  });
            } else {
                video.pause();
            }
        });
    }, options);

    document.querySelectorAll('video').forEach(video => {
        if (video.closest('.main .visual_sect .bg')) return;
        observer.observe(video);
    });

    

    const viewport = document.querySelector('meta[name="viewport"]');
    const originalContent = viewport.getAttribute('content');
    const lockContent =
        'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';

    function lockZoom() {
        viewport.setAttribute('content', lockContent);
    }

    function unlockZoom() {
        viewport.setAttribute('content', originalContent);
    }

    const noZoomInputs = document.querySelectorAll('.no-zoom-input');
    noZoomInputs.forEach((input) => {
        input.addEventListener('focus', lockZoom);
        input.addEventListener('blur', unlockZoom);
    });

    const processObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const target = entry.target;
            const conts = target.querySelectorAll('.right_cont .cont');

            if (entry.isIntersecting) {
                target.classList.add("active");
                let idx = 0;

                if (target.processInterval || target.processCompleted) return;

                function changeActive() {
                    conts[idx].classList.add('active');
                    idx++;
                    if (idx >= conts.length) {
                        clearInterval(target.processInterval);
                        target.processInterval = null;
                        target.processCompleted = true;
                    }
                }

                changeActive();

                if (!target.processCompleted) {
                    target.processInterval = setInterval(changeActive, 2000);
                }
            } else {
                target.classList.remove("active");
                conts.forEach(el => el.classList.remove('active'));

                if (target.processInterval) {
                    clearInterval(target.processInterval);
                    target.processInterval = null;
                }

                target.processCompleted = false;
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll(".process_sect").forEach((item) => {
        processObs.observe(item);
    });

});

if (document.querySelector(".com_check_box")) {
    document.querySelectorAll(".com_check_box").forEach(function (box) {
        var list = box.querySelector(".com_check_list");
        var moreWrap = box.querySelector(".more_btn");
        var btn = box.querySelector(".more_btn .btn");

        var items = list.querySelectorAll(".item");
        var toggleText = btn.querySelector(".txt");
        var hasMore = items.length > 6;

        list.classList.remove("open");
        list.classList.remove("has_more");
        moreWrap.classList.remove("active");
        if (toggleText) toggleText.textContent = "더보기";

        if (!hasMore) return;

        moreWrap.classList.add("active");
        list.classList.add("has_more");

        btn.addEventListener("click", function () {
            var isOpen = list.classList.toggle("open");
            if (toggleText) toggleText.textContent = isOpen ? "접기" : "더보기";
        });
    });
}

const limit = 8;

document.querySelectorAll('.keyword_form').forEach(form => {

    const keyword = form.querySelector('.keyword');
    if (!keyword) return;

    const btns = keyword.querySelectorAll('.btn');

    if (btns.length > limit) {

        btns.forEach((btn, i) => {
            if (i >= limit) btn.classList.add('none');
        });

        const moreBtn = document.createElement('button');
        moreBtn.type = 'button';
        moreBtn.className = 'btn_more';

        moreBtn.innerHTML = `
<svg width="42" height="40" viewBox="0 0 42 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.5" y="0.5" width="41" height="39" rx="19.5" stroke="#CFCFCF"/>
<path d="M21.8574 19.1426H27V20.8564H21.8574V26H20.1436V20.8564H15V19.1426H20.1436V14H21.8574V19.1426Z" fill="#1C1C1C"/>
</svg>
        `;

        btns[limit - 1].after(moreBtn);

        moreBtn.addEventListener('click', function () {
            keyword.querySelectorAll('.btn.none').forEach(btn => {
                btn.classList.remove('none');
            });
            this.remove();
        });

    }

});
