// script for hiding footer and show emoji div

$(function () {
    $("#emoji-button").click(function () {
        $(".chat-footer").addClass('hidden');
        $(".emoji-wrap").removeClass('hidden');
        var clientHeight = document.getElementById('chat-container-wrap').clientHeight;
        var newHeight = clientHeight - 263;
        var newHeightTag = newHeight + 'px';
        document.getElementById('chat-body-wrap').style.height = newHeightTag;
    });
});

// script to hide emoji div and show chat footer 

$(function () {
    $(".keyboard-button").click(function () {
        $(".emoji-wrap").addClass('hidden');
        $(".audio-wrap").addClass('hidden');
        $(".chat-footer").removeClass('hidden');
        var clientHeight = document.getElementById('chat-container-wrap').clientHeight;
        var newHeight = clientHeight - 116;
        var newHeightTag = newHeight + 'px';
        document.getElementById('chat-body-wrap').style.height = newHeightTag;
    });
});


// script for hiding footer and show audio div

$(function () {
    $("#audio-button").click(function () {
        $(".chat-footer").addClass('hidden');
        $(".audio-wrap").removeClass('hidden');
        var clientHeight = document.getElementById('chat-container-wrap').clientHeight;
        var newHeight = clientHeight - 263;
        var newHeightTag = newHeight + 'px';
        document.getElementById('chat-body-wrap').style.height = newHeightTag;
    });
});


// $(document).ready ( function(){
//     alert('ok');
//  });​


// window.onload = (event) => {
//     var offsetHeight = document.getElementsByClassName('chat-body').offsetHeight;
//     // alert(offsetHeight);
//     alert($("div").height());
// };