(function($){
	/**
	*  initialize_field
	*
	*  This function will initialize the $field.
	*
	*  @date	30/11/17
	*  @since	5.6.5
	*
	*  @param	n/a
	*  @return	n/a
	*/

	var Field = acf.models.SelectField.extend({

		type: 'anything_link'

	});

	acf.registerFieldType( Field );

})(jQuery);
