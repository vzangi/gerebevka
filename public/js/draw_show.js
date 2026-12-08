$(function(){
    $('.items').on('click', '.draw', function(){
        if ($(this).hasClass('selected')) return;
        const self = this;

        const { id } = $(self).data()

        $.ajax({
            url: `/draws/select/${id}`,
            success: function(res) {
                const { error, number, name } = res;
                if (error) return alert(error);

                $(self).addClass('selected')
                $(self).find('span').text(number);
                $(`.draw-user[data-id=${id}]`).text(` - ${name}`)
            }
        })
    })
})