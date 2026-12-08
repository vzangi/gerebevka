$(function(){
    $('.remove-user').click(function(){
        if (!confirm('Удалить участника?')) return false;
    })
})