$(function(){
    $('.form-check-input').change(function(){
        const length = $('.form-check-input:checked').length
        const g = Array.from({ length }, (_, i) => i + 1).join(',')
        $('#items').val(g)
    })

    $('#drawform').submit(function(){
        const g = $('#items').val().split(',')
        const length = $('.form-check-input:checked').length
        if (length != g.length) {
            alert('Количество участников жеребьёвки не совпадает с количеством жребиев!')
            return false
        }
    })
})