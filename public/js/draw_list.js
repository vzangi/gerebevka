$(function(){
    $('.remove-draw').click(function(){
        if (!confirm('Удалить жеребьёвку?')) return false;
    })
})