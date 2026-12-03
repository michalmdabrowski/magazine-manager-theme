(function () {
  var OO = window.OO || { rest: "/wp-json/", home: "/" };
  var TOKEN_KEY = "oo_jwt";

  function rest(path, options) {
    options = options || {};
    var headers = options.headers || {};
    headers.Accept = "application/json";
    var token = localStorage.getItem(TOKEN_KEY);
    if (token) headers.Authorization = "Bearer " + token;
    if (options.json) {
      headers["Content-Type"] = "application/json";
      options.body = JSON.stringify(options.json);
    }
    return fetch(OO.rest.replace(/\/$/, "") + path, {
      method: options.method || "GET",
      headers: headers,
      body: options.body || null,
    }).then(function (res) {
      return res.text().then(function (text) {
        var data = text ? JSON.parse(text) : null;
        if (!res.ok) {
          var err = new Error((data && (data.message || (data.data && data.data.message))) || "Błąd żądania");
          err.payload = data;
          throw err;
        }
        return data;
      });
    });
  }

  function toast(message) {
    var el = document.getElementById("oo-toast");
    if (!el) return;
    el.hidden = false;
    el.textContent = message;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 4200);
  }

  function setToken(token) {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
      document.cookie = "oo_jwt=" + encodeURIComponent(token) + "; path=/; SameSite=Lax";
    } else {
      localStorage.removeItem(TOKEN_KEY);
      document.cookie = "oo_jwt=; path=/; Max-Age=0";
    }
  }

  function decode(token) {
    try {
      var part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      return JSON.parse(atob(part));
    } catch (e) {
      return null;
    }
  }

  var header = document.querySelector("[data-header]");
  var nav = document.querySelector("[data-nav]");
  var toggle = document.querySelector("[data-nav-toggle]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () { nav.classList.toggle("is-open"); });
  }
  var searchForm = document.querySelector("[data-search-form]");
  var searchOpen = document.querySelector("[data-search-open]");
  if (searchOpen && searchForm) {
    searchOpen.addEventListener("click", function () {
      searchForm.hidden = !searchForm.hidden;
      if (!searchForm.hidden) {
        var input = searchForm.querySelector("input");
        if (input) input.focus();
      }
    });
  }
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-sticky", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  document.querySelectorAll("[data-slider]").forEach(function (root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll(".oo-slider__slide"));
    if (slides.length < 2) return;
    var index = 0;
    function show(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach(function (slide, i) { slide.classList.toggle("is-active", i === index); });
    }
    var prev = root.querySelector("[data-slider-prev]");
    var next = root.querySelector("[data-slider-next]");
    if (prev) prev.addEventListener("click", function () { show(index - 1); });
    if (next) next.addEventListener("click", function () { show(index + 1); });
    setInterval(function () { show(index + 1); }, 7000);
  });

  document.querySelectorAll("[data-switch]").forEach(function (root) {
    root.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-switch-btn]");
      if (!btn) return;
      var id = btn.getAttribute("data-switch-btn");
      root.querySelectorAll("[data-switch-btn]").forEach(function (item) {
        item.classList.toggle("is-active", item === btn);
      });
      root.querySelectorAll("[data-switch-panel]").forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-switch-panel") !== id;
      });
    });
  });

  document.querySelectorAll("[data-expand]").forEach(function (list) {
    list.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-expand-toggle]");
      if (!btn) return;
      var item = btn.parentElement;
      var open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  var lightbox = null;
  document.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-lightbox]");
    if (!btn) {
      if (lightbox && event.target === lightbox) lightbox.remove();
      return;
    }
    if (!lightbox) {
      lightbox = document.createElement("div");
      lightbox.className = "oo-lightbox";
      document.body.appendChild(lightbox);
    }
    lightbox.innerHTML = '<img alt="" src="' + btn.getAttribute("data-lightbox") + '">';
    lightbox.addEventListener("click", function () { lightbox.remove(); lightbox = null; }, { once: true });
  });

  document.querySelectorAll(".oo-adverts").forEach(function (box) {
    var items = Array.prototype.slice.call(box.querySelectorAll(".oo-advert"));
    if (!items.length) return;
    var seconds = parseInt(box.getAttribute("data-rotation") || "0", 10);
    var index = 0;
    function ping(item, kind) {
      var id = item.getAttribute("data-advert");
      if (!id) return;
      rest("/v2/adverts/" + kind + "?id=" + encodeURIComponent(id)).catch(function () {});
    }
    function activate(i) {
      items.forEach(function (item, n) { item.classList.toggle("is-active", n === i); });
      if (items[i]) ping(items[i], "display");
    }
    activate(0);
    if (seconds > 0 && items.length > 1) {
      setInterval(function () {
        index = (index + 1) % items.length;
        activate(index);
      }, seconds * 1000);
    }
    items.forEach(function (item) {
      item.addEventListener("click", function () { ping(item, "click"); });
    });
  });

  var popupRoot = document.querySelector("[data-popup]");
  var popupData = document.getElementById("oo-popups");
  if (popupRoot && popupData) {
    var popups = [];
    try { popups = JSON.parse(popupData.textContent || "[]"); } catch (e) { popups = []; }
    var path = location.pathname.replace(/^\/|\/$/g, "");
    var match = popups.find(function (popup) {
      if (popup.show === "all") return true;
      if (popup.show === "main_page") return path === "";
      return (popup.pages || []).indexOf(path) !== -1;
    });
    if (match && match.image) {
      var seen = localStorage.getItem("oo_popup_" + match.id);
      var wait = (match.interval || 0) * 3600000;
      if (!seen || Date.now() - parseInt(seen, 10) > wait) {
        var img = popupRoot.querySelector("[data-popup-image]");
        var link = popupRoot.querySelector("[data-popup-link]");
        img.src = match.image;
        img.alt = match.alt || "";
        if (match.url) link.href = match.url;
        setTimeout(function () { popupRoot.hidden = false; }, (match.delay || 0) * 1000);
        popupRoot.querySelector("[data-popup-close]").addEventListener("click", function () {
          popupRoot.hidden = true;
          localStorage.setItem("oo_popup_" + match.id, String(Date.now()));
        });
      }
    }
  }

  function msg(form, text) {
    var node = form.querySelector("[data-form-msg]");
    if (node) node.textContent = text;
    else toast(text);
  }

  document.querySelectorAll("[data-login-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var body = new FormData(form);
      fetch(OO.rest.replace(/\/$/, "") + "/jwt-auth/v1/token", { method: "POST", body: body })
        .then(function (res) { return res.json().then(function (data) { if (!res.ok) throw data; return data; }); })
        .then(function (data) {
          var token = data && data.data ? data.data.token || data.token : data.token;
          if (data && data.token) token = data.token;
          if (data && data.data && data.data.token) token = data.data.token;
          setToken(token);
          location.href = OO.profile || "/profil";
        })
        .catch(function () { msg(form, "Nieprawidłowy użytkownik lub hasło."); });
    });
  });

  document.querySelectorAll("[data-register-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = Object.fromEntries(new FormData(form).entries());
      data.acceptRegulations = !!form.querySelector("[name=acceptRegulations]").checked;
      data.newsletter = !!form.querySelector("[name=newsletter]").checked;
      rest("/ex/register/user", { method: "POST", json: data })
        .then(function (res) {
          msg(form, (res && res.message) || "Konto utworzone. Sprawdź e-mail i potwierdź adres.");
          form.reset();
        })
        .catch(function (err) { msg(form, err.message); });
    });
  });

  document.querySelectorAll("[data-reset-request]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var body = new FormData(form);
      fetch(OO.rest.replace(/\/$/, "") + "/ex/account/password/reset", { method: "POST", body: body })
        .then(function () { msg(form, "Jeśli konto istnieje, wysłaliśmy link do zmiany hasła."); })
        .catch(function () { msg(form, "Nie udało się wysłać wiadomości."); });
    });
  });

  document.querySelectorAll("[data-new-password]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      rest("/ex/reset-password", {
        method: "POST",
        json: {
          key: form.getAttribute("data-key"),
          login: form.getAttribute("data-login"),
          password: new FormData(form).get("password"),
        },
      }).then(function () {
        msg(form, "Hasło zostało zmienione.");
        setTimeout(function () { location.href = OO.login || "/strona-logowania"; }, 800);
      }).catch(function () { msg(form, "Link jest nieprawidłowy albo wygasł."); });
    });
  });

  var verify = document.querySelector("[data-verify]");
  if (verify) {
    var token = verify.getAttribute("data-token");
    if (token && token !== "false") {
      rest("/ex/valid/verify?token=" + encodeURIComponent(token), { method: "POST", json: { token: token } })
        .then(function (res) {
          var text = (res && res.message) || (res && res.data && res.data.message) || "Konto zostało potwierdzone.";
          verify.querySelector("[data-verify-msg]").textContent = text;
        })
        .catch(function () {
          verify.querySelector("[data-verify-msg]").textContent = "Link przestał być ważny. Zarejestruj się ponownie.";
        });
    }
  }

  document.querySelectorAll("[data-contact-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = Object.fromEntries(new FormData(form).entries());
      rest("/ex/mail", { method: "POST", json: data })
        .then(function () { msg(form, "Wiadomość została wysłana."); form.reset(); })
        .catch(function () { msg(form, "Nie udało się wysłać wiadomości."); });
    });
  });

  document.querySelectorAll("[data-newsletter]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = Object.fromEntries(new FormData(form).entries());
      data.event = "newsletter";
      var body = new FormData();
      Object.keys(data).forEach(function (key) { body.append(key, data[key]); });
      fetch(OO.rest.replace(/\/$/, "") + "/ex/newsletter", { method: "POST", body: body })
        .then(function () { msg(form, "Zapis do newslettera przyjęty."); form.reset(); })
        .catch(function () { msg(form, "Nie udało się zapisać do newslettera."); });
    });
  });

  var profile = document.querySelector("[data-profile]");
  if (profile) {
    var token = localStorage.getItem(TOKEN_KEY);
    var app = profile.querySelector("[data-profile-app]");
    var gate = profile.querySelector("[data-profile-gate]");
    if (!token) {
      if (app) app.hidden = true;
    } else {
      if (gate) gate.hidden = true;
      if (app) app.hidden = false;
      var payload = decode(token) || {};
      var billing = payload.billingAddress || {};
      profile.querySelectorAll("[data-field]").forEach(function (input) {
        var key = input.getAttribute("data-field");
        if (key === "email") input.value = payload.user_email || payload.email || "";
        else if (key === "firstName") input.value = billing.firstName || payload.firstName || "";
        else if (key === "lastName") input.value = billing.lastName || payload.lastName || "";
        else if (billing[key]) input.value = billing[key];
      });
      profile.querySelectorAll("[data-tab]").forEach(function (button) {
        button.addEventListener("click", function () {
          profile.querySelectorAll("[data-tab]").forEach(function (item) { item.classList.toggle("is-active", item === button); });
          profile.querySelectorAll("[data-panel]").forEach(function (panel) {
            panel.hidden = panel.getAttribute("data-panel") !== button.getAttribute("data-tab");
          });
        });
      });
      var logout = profile.querySelector("[data-logout]");
      if (logout) logout.addEventListener("click", function () { setToken(""); location.href = OO.home; });
      var dataForm = profile.querySelector("[data-profile-data]");
      if (dataForm) dataForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var fields = Object.fromEntries(new FormData(dataForm).entries());
        rest("/ex/user", { method: "PUT", json: { firstName: fields.firstName, lastName: fields.lastName, email: fields.email } })
          .then(function () {
            return rest("/ex/user/billing-address", { method: "PUT", json: fields });
          })
          .then(function () { msg(dataForm, "Dane zostały zapisane."); })
          .catch(function (err) { msg(dataForm, err.message); });
      });
      var passForm = profile.querySelector("[data-profile-password]");
      if (passForm) passForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var fields = Object.fromEntries(new FormData(passForm).entries());
        if (fields.password !== fields.passwordRepeat) { msg(passForm, "Hasła nie są takie same."); return; }
        rest("/ex/user/password-reset", { method: "PUT", json: { password: fields.password } })
          .then(function () { msg(passForm, "Hasło zostało zmienione."); })
          .catch(function (err) { msg(passForm, err.message); });
      });
      var ordersBox = profile.querySelector("[data-orders]");
      if (ordersBox) {
        rest("/v2/user/orders").then(function (res) {
          var list = (res && res.data) || res || [];
          if (!list.length) { ordersBox.textContent = "Brak zamówień."; return; }
          ordersBox.innerHTML = "<ul class='oo-materials'>" + list.map(function (order) {
            return "<li>#" + order.id + " — " + (order.status || "") + " — " + (order.total || "") + "</li>";
          }).join("") + "</ul>";
        }).catch(function () { ordersBox.textContent = "Nie udało się pobrać zamówień."; });
      }
      var invoicesBox = profile.querySelector("[data-invoices]");
      if (invoicesBox) {
        rest("/ex/user/invoices").then(function (res) {
          var list = (res && res.data) || [];
          if (!list.length) { invoicesBox.textContent = "Brak faktur."; return; }
          invoicesBox.innerHTML = "<ul class='oo-materials'>" + list.map(function (invoice) {
            var href = invoice.url || invoice.link || "#";
            var label = invoice.number || invoice.title || invoice.id || "Faktura";
            return "<li><a href='" + href + "'>" + label + "</a></li>";
          }).join("") + "</ul>";
        }).catch(function () { invoicesBox.textContent = "Nie udało się pobrać faktur."; });
      }
      var codeForm = profile.querySelector("[data-profile-code]");
      if (codeForm) codeForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var code = new FormData(codeForm).get("code");
        rest("/ex/user/check/code", { method: "POST", json: { code: code } })
          .then(function (res) {
            var found = (res && res.data && res.data.code) || {};
            return rest("/ex/user/activate/subscription", {
              method: "POST",
              json: { code: code, orderId: found.order_id || found.orderId, subscriptionTime: found.subscription_time || found.subscriptionTime || found.days },
            });
          })
          .then(function () { msg(codeForm, "Prenumerata została aktywowana. Zaloguj się ponownie, aby odświeżyć dostęp."); })
          .catch(function (err) { msg(codeForm, err.message || "Nie udało się aktywować kodu."); });
      });
    }
  }

  var checkout = document.querySelector("[data-checkout]");
  if (checkout) {
    var productId = checkout.getAttribute("data-product");
    var orderId = checkout.getAttribute("data-order");
    var qty = checkout.querySelector("[data-qty]");
    var price = checkout.querySelector("[data-price]");
    var coupon = "";
    function renderQuote() {
      if (!productId || orderId) return;
      rest("/ex/store/quote", { method: "POST", json: { productId: Number(productId), quantity: Number(qty.value || 1), coupon: coupon } })
        .then(function (quote) {
          if (price) price.textContent = Number(quote.total).toFixed(2).replace(".", ",") + " zł";
          checkout.setAttribute("data-total", quote.total);
        })
        .catch(function (err) { toast(err.message); });
    }
    if (qty) qty.addEventListener("change", renderQuote);
    renderQuote();
    var couponForm = checkout.querySelector("[data-coupon-form]");
    if (couponForm) couponForm.addEventListener("submit", function (event) {
      event.preventDefault();
      coupon = new FormData(couponForm).get("coupon") || "";
      renderQuote();
    });
    var pay = checkout.querySelector("[data-pay-form]");
    if (pay) pay.addEventListener("submit", function (event) {
      event.preventDefault();
      var fields = Object.fromEntries(new FormData(pay).entries());
      var start = orderId
        ? Promise.resolve({ id: Number(orderId), total: Number(checkout.getAttribute("data-total")), sessionId: orderId + "-pay", email: fields.email })
        : rest("/ex/store/order", {
          method: "POST",
          json: { productId: Number(productId), quantity: Number(qty ? qty.value : 1), coupon: coupon, billing: fields },
        });
      start.then(function (order) {
        return rest("/ex/register/transaction", {
          method: "POST",
          json: {
            amount: order.total,
            sessionId: order.sessionId,
            currency: "PLN",
            description: OO.appName || "Zamówienie",
            emailClient: fields.email || order.email,
            firstName: fields.first_name,
            lastName: fields.last_name,
            address: fields.address_1,
            zipCode: fields.postcode,
            city: fields.city,
          },
        }).then(function (paymentToken) {
          var tokenValue = typeof paymentToken === "string" ? paymentToken : (paymentToken && (paymentToken.token || paymentToken.data));
          if (!OO.paymentUrl) throw new Error("Brak OO_PAYMENT_URL w config.php. Zamówienie zapisano, płatności nie przekierowano.");
          location.href = OO.paymentUrl.replace(/\/$/, "") + "/trnRequest/" + tokenValue;
        });
      }).catch(function (err) { msg(pay, err.message); });
    });
  }
})();
