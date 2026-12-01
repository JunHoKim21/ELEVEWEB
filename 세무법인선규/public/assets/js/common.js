
function alertLayer(msg, title, callback) {
    let targetBody = $('body');
    if ($('#layout_header').length == 0) {
        targetBody = $(parent.document.body);
    }

    const rndStr = generateRandomString(10);

    let html = `
    <div class="msg_layer" id="alert_layer_${rndStr}">
        <div class="modal_wrap">
            <div class="scroll_box">
                <div class="modal_cont">
                    <div class="cont">
                        <p class="alertMessage_${rndStr}"></p>
                        <div class="btn_wrap">
                            <button class="btm_btn small" id="alertBtn_${rndStr}">확인</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;

    targetBody.append(html);

    const modal = targetBody.find('#alert_layer_' + rndStr);
    const modalMessage = targetBody.find('.alertMessage_' + rndStr);

    modalMessage.html(msg);

    const alertBtn = targetBody.find('#alertBtn_' + rndStr);
    modal.addClass('open');

    document.activeElement.blur();

    alertBtn.on('click', function () {
        targetBody.find('#alert_layer_' + rndStr).remove();
        if (callback) callback();
    });

    $(document).on('keydown.alertLayer', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const topModal = $('.msg_layer').last();
            if (topModal.length) {
                topModal.find('.btm_btn').click();
            }
        }
    });

    alertBtn.on('click', function () {
        $(document).off('keydown.alertLayer');
    });
}

var loadingYn = 'Y';

function setCookie(name, value, expiredays) {
    var todayDate = new Date();
    todayDate.setDate(todayDate.getDate() + expiredays);
    document.cookie = name + "=" + escape(value) + "; path=/; expires=" + todayDate.toGMTString() + ";"
}

function ajaxMultiProc_new(divid, returnData) {

    if (imageOCRLoading) {
        alertLayer('OCR 처리 중입니다. 잠시 후 다시 시도해주세요.');
        return;
    }

    if (loadingYn == 'Y') {
        $('#loading').show();
    }

    let formData = new FormData($('#' + divid)[0]);

    if (!(typeof commonFileUploadArr === 'undefined')) {
        if (commonFileUploadArr[divid] != undefined) {
            var keys = Object.keys(commonFileUploadArr[divid]);
            $.each(keys, function (k, v) {

                formData.append("commonFileUploadField[]", commonFileUploadArr[divid][v].fileField);
                formData.append(commonFileUploadArr[divid][v].fileField + "MaxCount", commonFileMaxCount[divid][v]);
                formData.append(commonFileUploadArr[divid][v].fileField + "MaxSize", commonFileMaxSize[divid][v]);

                for (let i = 0; i < commonFileUploadArr[divid][v].files.length; i++) {
                    if (commonFileUploadArr[divid][v].files[i] instanceof File) {
                        formData.append(commonFileUploadArr[divid][v].fileField + "FileIdx[]", "");
                        formData.append(commonFileUploadArr[divid][v].fileField + "[]", commonFileUploadArr[divid][v].files[i]);
                        formData.append(commonFileUploadArr[divid][v].fileField + "Type[]", 'SELECTED');
                    } else {
                        formData.append(commonFileUploadArr[divid][v].fileField + "FileIdx[]", commonFileUploadArr[divid][v].files[i].fileIdx);
                        formData.append(commonFileUploadArr[divid][v].fileField + "Type[]", 'UPLOADED');
                    }
                }
            });
        }
    }

    $.ajax({
        url: $('#' + divid).attr('action'),
        type: "POST",
        dataType: "json",
        data: formData,
        processData: false,
        contentType: false,
        beforeSend: function () {
        },
        uploadProgress: function (event, position, total, percentComplete) {
        },
        success: function (data) {
            $('#loading').hide();
            returnData(data);
        },
        error: function (xhr, ajaxOptions, thrownError) {
            $('#loading').hide();
            alert(xhr.status + " : " + thrownError);
        }
    });
}

let imageOCRLoading = false;

$(document).on("input", ".phoneNumberFormat", function () {
    let value = $(this).val().replace(/[^0-9]/g, "");

    value = value.slice(0, 11);

    if (value.startsWith('02')) {
        if (value.length > 2 && value.length < 6) {
            value = value.replace(/(\d{2})(\d{1,3})/, "$1-$2");
        } else if (value.length >= 6 && value.length <= 9) {
            value = value.replace(/(\d{2})(\d{3})(\d{1,4})/, "$1-$2-$3");
        } else if (value.length >= 10) {
            value = value.replace(/(\d{2})(\d{4})(\d{4})/, "$1-$2-$3");
        }
    } else {
        if (value.length > 3 && value.length < 8) {
            value = value.replace(/(\d{2,3})(\d{1,4})/, "$1-$2");
        } else if (value.length >= 8) {
            value = value.replace(/(\d{2,3})(\d{3,4})(\d{4})/, "$1-$2-$3");
        }
    }

    $(this).val(value);
});

$(document).on("input", ".telNumberFormat", function () {
    let value = $(this).val().replace(/[^0-9]/g, "");

    value = value.slice(0, 11);

    let formattedValue = '';

    if (value.startsWith('02')) {
        if (value.length > 2 && value.length < 6) {
            formattedValue = value.replace(/(\d{2})(\d{1,4})/, "$1-$2");
        } else if (value.length === 6) {
            formattedValue = value.replace(/(\d{2})(\d{3})(\d{1})/, "$1-$2-$3");
        } else if (value.length > 6 && value.length < 10) {
            if (value.length === 9) {
                formattedValue = value.replace(/(\d{2})(\d{3})(\d{4})/, "$1-$2-$3");
            } else {
                formattedValue = value.replace(/(\d{2})(\d{3,4})(\d{1,4})/, "$1-$2-$3");
            }
        } else if (value.length >= 10) {
            formattedValue = value.replace(/(\d{2})(\d{4})(\d{4})/, "$1-$2-$3");
        } else {
            formattedValue = value;
        }
    }
    else if (value.startsWith('0')) {
        if (value.length > 3 && value.length < 7) {
            formattedValue = value.replace(/(\d{3})(\d{1,4})/, "$1-$2");
        } else if (value.length === 7) {
            formattedValue = value.replace(/(\d{3})(\d{3})(\d{1})/, "$1-$2-$3");
        } else if (value.length > 7 && value.length < 11) {
            if (value.length === 10) {
                formattedValue = value.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
            } else {
                formattedValue = value.replace(/(\d{3})(\d{3,4})(\d{1,4})/, "$1-$2-$3");
            }
        } else if (value.length >= 11) {
            formattedValue = value.replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3");
        } else {
            formattedValue = value;
        }
    } else {
        formattedValue = value;
    }

    $(this).val(formattedValue);
});

$(document).on("compositionstart", ".emailFormat", function () {
    $(this).data('composing', true);
}).on("compositionend", ".emailFormat", function () {
    $(this).data('composing', false);
    $(this).val($(this).val().replace(/[^a-z0-9@_.-]/gi, ''));
}).on("input", ".emailFormat", function () {
    if (!$(this).data('composing')) {
        $(this).val($(this).val().replace(/[^a-z0-9@_.-]/gi, ''));
    }
});

$(document).on("input", ".numberFormat", function () {
    $(this).val($(this).val().replace(/[^0-9]/g, ""));
});

$(document).on("input", ".decimalFormat", function () {
    let value = $(this).val();
    value = value.replace(/[^0-9.]/g, "");
    const parts = value.split(".");
    if (parts.length > 2) {
        value = parts[0] + "." + parts.slice(1).join("");
    }
    $(this).val(value);
});

function modalClose(type) {
    if (type != null) {
        if (confirm('팝업을 닫으시겠습니까? 입력하신 정보는 모두 초기화 됩니다.')) {
            $('.modal').find('input[type=text]').val('');
            $('.modal').find('input[type=tel]').val('');
            $(".modal").removeClass("open");
            $('html').removeClass('scroll_none');
        }
    } else {
        var modalVideo = document.querySelector(".modal_cont video");
        if (modalVideo) {
            modalVideo.pause();
        }

        $('.modal').find('input[type=text]').val('');
        $('.modal').find('input[type=tel]').val('');
        $(".modal").removeClass("open");
        $('html').removeClass('scroll_none');
        $('.modal_cont.video_modal').empty();
    }

    $("html").removeClass("scroll_none")

}

// 약관·정책 모달: /modals/{이름}.html 정적 파일을 불러와 표시
var OVER_MODALS = ['privacy', 'privacyPolicy', 'personal', 'disclaimer'];
function openOverModal(modalName) {
    if (OVER_MODALS.indexOf(modalName) === -1) return;
    $('#modalOverView').load('/modals/' + modalName + '.html', function (res, status) {
        if (status === 'error') { alert('내용을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'); return; }
        openOverModalEnd();
        if (typeof lenis !== 'undefined' && lenis) lenis.stop();
        $('#modalOverView .sg_terms_close').trigger('focus');
    });
}
$(document).on('keydown', function (e) {
    if (e.key === 'Escape' && $('.over_modal').hasClass('open')) overModalClose();
});

function openOverModalEnd(v) {
    $("html").addClass("scroll_none")
    $(".over_modal").addClass("open");
    $(".over_modal").scrollTop(0);
}

function overModalClose(type) {
    if (type != null) {
        if (confirm('팝업을 닫으시겠습니까? 입력하신 정보는 모두 초기화 됩니다.')) {
            $('.over_modal').find('input[type=text]').val('');
            $('.over_modal').find('input[type=tel]').val('');
            $(".over_modal").removeClass("open");
            $('html').removeClass('scroll_none');
        }
    } else {
        $('.over_modal').find('input[type=text]').val('');
        $('.over_modal').find('input[type=tel]').val('');
        $(".over_modal").removeClass("open");
        $('html').removeClass('scroll_none');
    }
    if (typeof lenis !== 'undefined' && lenis) lenis.start();
}

function generateRandomString(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        result += characters.charAt(randomIndex);
    }

    return result;
}

function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        let date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + value + expires + "; path=/";
}

