export const renderCheckout = (showCheckout) => {
  if (showCheckout) {
    const main = document.querySelector('main');
    // Create a form element for checkout Form
    const checkout_form = document.createElement('form');
    main.appendChild(checkout_form);

    const name_fieldset = document.createElement('fieldset');
    checkout_form.appendChild(name_fieldset);

    const name_legend = document.createElement('legend');
    name_legend.textContent = 'اطلاعات تماس';
    name_fieldset.appendChild(name_legend);

    const fullName_label = document.createElement('label');
    fullName_label.htmlFor = 'full-name';
    fullName_label.textContent = 'نام و نام خانوادگی';
    checkout_form.appendChild(fullName_label);

    const fullName_input = document.createElement('input');
    fullName_input.type = 'text';
    fullName_input.name = 'full-name';
    fullName_input.id = 'full-name';
    fullName_input.className = 'border';
    checkout_form.appendChild(fullName_input);
  }
};
