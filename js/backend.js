'use strict';

// Учебный сервер js.dump.academy больше не работает: объявления берутся
// из js/data.js, отправка формы имитируется локально.
(function () {
  var errorButton;
  var errorBody;

  var get = function (onLoad, onError) {
    if (window.data && window.data.ADS) {
      onLoad(window.data.ADS);
    } else {
      onError('Не удалось загрузить объявления');
    }
  };

  var set = function (onLoad) {
    onLoad();
  };

  var onError = function (errorMessage) {
    var errorTemplate = document.querySelector('#error')
      .content;
    var error = errorTemplate.cloneNode(true);
    errorBody = error.querySelector('.error');
    var message = error.querySelector('.error__message');
    errorButton = error.querySelector('.error__button');
    message.textContent = errorMessage;
    document.body.insertAdjacentElement('afterbegin', errorBody);

    document.addEventListener('keydown', onErrorEscDown);
    document.addEventListener('click', onErrorOverlayDown);
    errorButton.addEventListener('click', onErrorButtonDown);
  };

  var closeError = function (error) {
    error.remove();
    window.map.deactivate();
    window.form.ads.classList.add('ad-form--disabled');
    window.map.parent.classList.add('map--faded');

    errorButton.removeEventListener('click', onErrorButtonDown);
    document.removeEventListener('click', onErrorOverlayDown);
    document.removeEventListener('keydown', onErrorEscDown);
  };

  var onErrorOverlayDown = function () {
    closeError(errorBody);
  };

  var onErrorEscDown = function (evt) {
    window.utils.onEscDown(evt, onErrorButtonDown);
  };

  var onErrorButtonDown = function () {
    closeError(errorBody);
  };

  window.backend = {};
  window.backend.set = set;
  window.backend.get = get;
  window.backend.mistaken = onError;
})();
