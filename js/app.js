/**
 * app.js
 * Semua logika render & interaksi menggunakan jQuery.
 * Data kendaraan & konfigurasi WhatsApp diambil dari products-data.js
 * (variabel global PRODUCTS, WHATSAPP_NUMBER, waLink) —
 * pastikan products-data.js dimuat SEBELUM app.js di setiap halaman.
 */

$(function () {

  /* ============ Template kartu mobil (home, catalog, related) ============ */
  function carCardTemplate(p) {
    var badgeClass = p.condition === "baru" ? "badge-new" : "badge-cert";
    return (
      '<div class="col-12 col-md-6 col-lg-4">' +
        '<a href="detail.html?id=' + p.id + '" class="car-card d-block h-100">' +
          '<div class="car-media">' +
            '<span class="car-badge ' + badgeClass + '">' + p.conditionLabel + '</span>' +
            '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy">' +
          '</div>' +
          '<div class="car-body">' +
            '<div class="c-cat">' + capitalize(p.category) + ' &middot; ' + p.year + '</div>' +
            '<h3>' + p.name + '</h3>' +
            '<div class="car-quickspecs">' +
              '<div>Tenaga<strong>' + p.power + '</strong></div>' +
              '<div>' + (p.km > 0 ? 'Odometer<strong>' + p.km.toLocaleString('id-ID') + ' km</strong>' : 'Kondisi<strong>Baru</strong>') + '</div>' +
              '<div>Warna<strong>' + p.color + '</strong></div>' +
            '</div>' +
            '<div class="car-price">' + formatRupiah(p.price) + '</div>' +
          '</div>' +
        '</a>' +
      '</div>'
    );
  }

  /* ============ Floating CTA: WhatsApp + Back to Top (semua halaman) ============ */
  var $waFab = $("#fabWhatsapp");
  if ($waFab.length) {
    $waFab.attr("href", waLink("Halo Aureus Motorworks, saya ingin bertanya soal unit yang tersedia."));
  }
  $(".nav-whatsapp").attr("href", waLink("Halo Aureus Motorworks, saya ingin bertanya soal unit yang tersedia."));
  var $topFab = $("#fabTop");
  if ($topFab.length) {
    $(window).on("scroll", function () {
      if ($(window).scrollTop() > 400) { $topFab.addClass("visible"); }
      else { $topFab.removeClass("visible"); }
    });
    $topFab.on("click", function (e) {
      e.preventDefault();
      $("html, body").animate({ scrollTop: 0 }, 500);
    });
  }

  /* ============ HOME: render unit unggulan ============ */
  var $featured = $("#featuredGrid");
  if ($featured.length) {
    PRODUCTS.filter(function (p) { return p.featured; }).slice(0, 3).forEach(function (p) {
      $featured.append(carCardTemplate(p));
    });
  }

  /* ============ CATALOG: render semua unit + filter ============ */
  var $catalogGrid = $("#catalogGrid");
  if ($catalogGrid.length) {
    renderCatalog(PRODUCTS);
    $(".filter-tab").on("click", function () {
      $(".filter-tab").removeClass("active");
      $(this).addClass("active");
      var filter = $(this).data("filter");
      var filtered = PRODUCTS.filter(function (p) {
        if (filter === "all") return true;
        if (filter === "baru" || filter === "bersertifikat") return p.condition === filter;
        return p.category === filter;
      });
      renderCatalog(filtered);
    });
  }

  function renderCatalog(list) {
    $catalogGrid.empty();
    if (list.length === 0) {
      $catalogGrid.html('<div class="col-12 text-center py-5" style="color:var(--muted);">Tidak ada unit yang cocok dengan filter ini.</div>');
    } else {
      list.forEach(function (p) { $catalogGrid.append(carCardTemplate(p)); });
    }
    $("#catalogCount").text(list.length);
  }

  /* ============ DETAIL PAGE ============ */
  var $detailWrap = $("#detailWrap");
  if ($detailWrap.length) {
    var params = new URLSearchParams(window.location.search);
    var product = getProductById(params.get("id"));

    if (!product) {
      $detailWrap.html(
        '<div class="text-center py-5">' +
          '<h2 class="disp mb-3">Unit tidak ditemukan</h2>' +
          '<p class="mb-4" style="color:var(--muted);">Unit yang Anda cari mungkin sudah terjual atau tautan tidak valid.</p>' +
          '<a href="catalog.html" class="btn btn-gold">Kembali ke Katalog</a>' +
        '</div>'
      );
    } else {
      document.title = product.name + " - Aureus Motorworks";
      renderDetail(product);
      renderRelated(product);
    }
  }

  function renderDetail(p) {
    $("#breadcrumbName").text(p.name);
    $("#detailMainImage").attr("src", p.image).attr("alt", p.name);

    var badgeClass = p.condition === "baru" ? "badge-new" : "badge-cert";
    $("#detailBadge").text(p.conditionLabel).removeClass("badge-new badge-cert").addClass(badgeClass);

    $("#detailCategory").html(capitalize(p.category) + " &middot; " + p.year);
    $("#detailName").text(p.name);
    $("#detailPrice").text(formatRupiah(p.price));
    $("#detailDescription").text(p.description);

    var $thumbs = $("#detailThumbs");
    $thumbs.empty();
    p.gallery.forEach(function (src, idx) {
      var activeClass = idx === 0 ? "active" : "";
      $thumbs.append(
        '<div class="col-4">' +
          '<div class="detail-thumb ' + activeClass + '" data-src="' + src + '">' +
            '<img src="' + src + '" alt="' + p.name + ' foto ' + (idx + 1) + '">' +
          '</div>' +
        '</div>'
      );
    });
    $(document).off("click", ".detail-thumb").on("click", ".detail-thumb", function () {
      $(".detail-thumb").removeClass("active");
      $(this).addClass("active");
      $("#detailMainImage").attr("src", $(this).data("src"));
    });

    var specs = [
      ["Merek", p.brand], ["Tahun", p.year], ["Warna", p.color],
      ["Odometer", p.km > 0 ? p.km.toLocaleString("id-ID") + " km" : "0 km (Baru)"],
      ["Tenaga Mesin", p.power], ["Akselerasi", p.accel],
      ["Transmisi", p.transmission], ["Penggerak", p.drivetrain],
      ["Kapasitas Kursi", p.seats + " Kursi"]
    ];
    var $specList = $("#detailSpecs");
    $specList.empty();
    specs.forEach(function (row) {
      $specList.append('<div class="spec-row"><span>' + row[0] + '</span><span>' + row[1] + '</span></div>');
    });

    var $hl = $("#detailHighlights");
    $hl.empty();
    p.highlights.forEach(function (h) { $hl.append("<li>" + h + "</li>"); });

    // CTA WhatsApp khusus unit ini
    $("#ctaWhatsapp").attr(
      "href",
      waLink("Halo, saya tertarik dengan unit " + p.name + " (" + formatRupiah(p.price) + "). Bisa dibantu info lebih lanjut?")
    );
  }

  function renderRelated(current) {
    var $related = $("#relatedGrid");
    if (!$related.length) return;
    var related = PRODUCTS.filter(function (p) {
      return p.id !== current.id && p.category === current.category;
    }).slice(0, 3);
    if (related.length === 0) {
      related = PRODUCTS.filter(function (p) { return p.id !== current.id; }).slice(0, 3);
    }
    related.forEach(function (p) { $related.append(carCardTemplate(p)); });
  }

  /* ============ ABOUT PAGE: tombol WhatsApp umum ============ */
  var $ctaAbout = $("#ctaAboutWhatsapp");
  if ($ctaAbout.length) {
    $ctaAbout.attr("href", waLink("Halo Aureus Motorworks, saya ingin tahu lebih lanjut soal layanan dan koleksi unit Anda."));
  }

});
