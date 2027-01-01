export const renderCheckout = (showCheckout) => {
  if (showCheckout) {
    let showAddress = false;

    const main = document.querySelector('main');
    // Create a form element for checkout Form
    const checkout_form = document.createElement('form');
    checkout_form.className =
      'flex flex-col absolute top-50 min-w-[90vw]  min-h-[85vh]  bg-blue-300 rounded-2xl px-5 py-10 leading-10';
    main.appendChild(checkout_form);
    /*-----------------------------------------CONTACT INFO-----------------------------------------------*/
    const name_fieldset = document.createElement('fieldset');
    name_fieldset.className = 'flex flex-col';
    checkout_form.appendChild(name_fieldset);

    const name_legend = document.createElement('legend');
    name_legend.textContent = 'اطلاعات تماس';
    name_fieldset.appendChild(name_legend);
    // Name
    const fullName_label = document.createElement('label');
    fullName_label.htmlFor = 'full-name';
    fullName_label.textContent = 'نام و نام خانوادگی';
    name_fieldset.appendChild(fullName_label);

    const fullName_input = document.createElement('input');
    fullName_input.type = 'text';
    fullName_input.name = 'full-name';
    fullName_input.id = 'full-name';
    fullName_input.className = 'border';
    fullName_input.required = true;
    fullName_input.minLength = 3;
    fullName_input.maxLength = 50;
    name_fieldset.appendChild(fullName_input);
    // Phone
    const phone_label = document.createElement('label');
    phone_label.textContent = 'شماره موبایل';
    phone_label.htmlFor = 'phone';
    name_fieldset.appendChild(phone_label);

    const phone_input = document.createElement('input');
    phone_input.type = 'tel';
    phone_input.className = 'border';
    phone_input.id = 'phone';
    phone_input.required = true;
    phone_input.name = 'phone-number';
    phone_input.minLength = 11;
    phone_input.maxLength = 11;
    phone_input.placeholder = 'مثال: 09123456789';
    name_fieldset.appendChild(phone_input);
    /*-----------------------------------------HOW TO RECEIVE ORDER-------------------------------------------*/
    const receive_fieldset = document.createElement('fieldset');
    receive_fieldset.className = '';
    checkout_form.appendChild(receive_fieldset);

    const receive_legend = document.createElement('legend');
    receive_legend.textContent = 'روش دریافت سفارش';
    receive_fieldset.appendChild(receive_legend);
    // Receive: address radio item
    const addressRadio_label = document.createElement('label');
    addressRadio_label.textContent = 'ارسال به آدرس';
    addressRadio_label.htmlFor = 'address-item';
    receive_fieldset.appendChild(addressRadio_label);

    const addressRadio_input = document.createElement('input');
    addressRadio_input.type = 'radio';
    addressRadio_input.name = 'receive';
    addressRadio_input.value = 'address';
    addressRadio_input.checked = true;
    addressRadio_input.id = 'address-item';
    addressRadio_input.required = true;
    receive_fieldset.appendChild(addressRadio_input);
    // Receive: pickup radio item
    const pickup_label = document.createElement('label');
    pickup_label.textContent = 'دریافت حضوری';
    pickup_label.htmlFor = 'pickup-item';
    receive_fieldset.appendChild(pickup_label);

    const pickup_input = document.createElement('input');
    pickup_input.type = 'radio';
    pickup_input.id = 'pickup-item';
    pickup_input.name = 'receive';
    pickup_input.value = 'pickup';
    receive_fieldset.appendChild(pickup_input);
    // Receive: dine_in radio item
    const dineIn_label = document.createElement('label');
    dineIn_label.textContent = 'سرو در سالن';
    dineIn_label.htmlFor = 'dineIn-item';
    receive_fieldset.appendChild(dineIn_label);

    const dineIn_input = document.createElement('input');
    dineIn_input.type = 'radio';
    dineIn_input.id = 'dineIn-item';
    dineIn_input.name = 'receive';
    dineIn_input.value = 'dine-in';
    receive_fieldset.appendChild(dineIn_input);

    // Receive: user address input when address radio item is clicked
    if (showAddress) {
      const address_label = document.createElement('label');
      address_label.textContent = 'آدرس';
      address_label.htmlFor = 'address';
      receive_fieldset.appendChild(address_label);

      const address_input = document.createElement('input');
      address_input.type = 'address';
      address_input.id = 'address';
      address_input.className = 'border';
      address_input.minLength = 10;
      receive_fieldset.appendChild(address_input);
    }

    /*-----------------------------------------ORDER EXPLANATIONS-----------------------------------------------*/
    const explanations_label = document.createElement('label');
    explanations_label.textContent = 'توضیحات';
    explanations_label.htmlFor = 'order-explanations';
    checkout_form.appendChild(explanations_label);

    const explanations_input = document.createElement('input');
    explanations_input.type = 'text';
    explanations_input.id = 'order-explanations';
    explanations_input.name = 'explanations';
    explanations_input.className = 'border';
    checkout_form.appendChild(explanations_input);
    /*-----------------------------------------CONTINUE TO PAY-----------------------------------------------*/
    const continueToPay_input = document.createElement('input');
    continueToPay_input.value = 'ادامه جهت پرداخت';
    continueToPay_input.type = 'submit';
    continueToPay_input.className =
      'px-2 py-1 bg-amber-800 text-white align-middle mx-auto rounded-xl mt-8.5 cursor-pointer hover:bg-amber-700 active:bg-amber-800';
    checkout_form.appendChild(continueToPay_input);
  }
};
