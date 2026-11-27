(function($) {
  $.fn.mauGallery = function(options) {
    var options = $.extend($.fn.mauGallery.defaults, options);
    var tagsCollection = [];
    return this.each(function() {
      $.fn.mauGallery.methods.createRowWrapper($(this));
      if (options.lightBox) {
        $.fn.mauGallery.methods.createLightBox(
          $(this),
          options.lightboxId,
          options.navigation
        );
      }
      $.fn.mauGallery.listeners(options);

      $(this)
        .children(".gallery-item")
        .each(function(index) {
          $.fn.mauGallery.methods.responsiveImageItem($(this));
          $.fn.mauGallery.methods.moveItemInRowWrapper($(this));
          $.fn.mauGallery.methods.wrapItemInColumn($(this), options.columns);
          if (options.lightBox && this.tagName === "IMG") {
            $(this).wrap('<button type="button" class="gallery-trigger" aria-haspopup="dialog"></button>');
          }
          var theTag = $(this).data("gallery-tag");
          if (
            options.showTags &&
            theTag !== undefined &&
            tagsCollection.indexOf(theTag) === -1
          ) {
            tagsCollection.push(theTag);
          }
        });

      if (options.showTags) {
        $.fn.mauGallery.methods.showItemTags(
          $(this),
          options.tagsPosition,
          tagsCollection
        );
      }

    });
  };
  $.fn.mauGallery.defaults = {
    columns: 3,
    lightBox: true,
    lightboxId: "galleryLightbox",
    showTags: true,
    tagsPosition: "bottom",
    navigation: true
  };
  $.fn.mauGallery.listeners = function(options) {
    $(".gallery").on("click", ".gallery-trigger", function() {
      $.fn.mauGallery.methods.openLightBox($(this).find(".gallery-item"), options.lightboxId, this);
    });

    $(".gallery").on("click", ".nav-link", $.fn.mauGallery.methods.filterByTag);
    $(".gallery").on("click", ".mg-prev", function() {
      $.fn.mauGallery.methods.moveInLightbox($(this).closest(".modal"), -1);
    });
    $(".gallery").on("click", ".mg-next", function() {
      $.fn.mauGallery.methods.moveInLightbox($(this).closest(".modal"), 1);
    });
    $(".gallery").on("keydown", ".modal", function(event) {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const direction = event.key === "ArrowLeft" ? -1 : 1;
        $.fn.mauGallery.methods.moveInLightbox($(this), direction);
      }
    });
  };
  $.fn.mauGallery.methods = {
    createRowWrapper(element) {
      if (
        !element
          .children()
          .first()
          .hasClass("row")
      ) {
        element.append('<div class="gallery-items-row row"></div>');
      }
    },
    wrapItemInColumn(element, columns) {
      if (columns.constructor === Number) {
        element.wrap(
          `<div class='item-column mb-4 col-${Math.ceil(12 / columns)}'></div>`
        );
      } else if (columns.constructor === Object) {
        var columnClasses = "";
        if (columns.xs) {
          columnClasses += ` col-${Math.ceil(12 / columns.xs)}`;
        }
        if (columns.sm) {
          columnClasses += ` col-sm-${Math.ceil(12 / columns.sm)}`;
        }
        if (columns.md) {
          columnClasses += ` col-md-${Math.ceil(12 / columns.md)}`;
        }
        if (columns.lg) {
          columnClasses += ` col-lg-${Math.ceil(12 / columns.lg)}`;
        }
        if (columns.xl) {
          columnClasses += ` col-xl-${Math.ceil(12 / columns.xl)}`;
        }
        element.wrap(`<div class='item-column mb-4${columnClasses}'></div>`);
      } else {
        console.error(
          `Columns should be defined as numbers or objects. ${typeof columns} is not supported.`
        );
      }
    },
    moveItemInRowWrapper(element) {
      element.appendTo(".gallery-items-row");
    },
    responsiveImageItem(element) {
      if (element.prop("tagName") === "IMG") {
        element.addClass("img-fluid");
      }
    },
    openLightBox(element, lightboxId, trigger) {
      const modal = $(`#${lightboxId}`);
      $.fn.mauGallery.methods.setLightboxImage(modal, element);
      modal.one("hidden.bs.modal", () => trigger.focus());
      bootstrap.Modal.getOrCreateInstance(modal[0]).show(trigger);
    },
    setLightboxImage(modal, image) {
      modal.data("currentImage", image[0]);
      const source = image.data("lightbox-src") || image.attr("src");
      const description = image.attr("alt") || "";
      modal.find(".lightboxImage").attr({ src: source, alt: description });
      modal.find(".lightbox-announcement").text(description);
    },
    moveInLightbox(modal, direction) {
      const gallery = modal.closest(".gallery");
      const tag = gallery.find(".active-tag").data("images-toggle") || "all";
      const images = gallery.find("img.gallery-item").filter(function() {
        return tag === "all" || $(this).data("gallery-tag") === tag;
      });
      const current = images.index(modal.data("currentImage"));
      if (current === -1) {
        return;
      }
      const next = (current + direction + images.length) % images.length;
      $.fn.mauGallery.methods.setLightboxImage(modal, images.eq(next));
    },
    createLightBox(gallery, lightboxId, navigation) {
      const controls = navigation ? `
        <div class="modal-footer justify-content-between">
          <button type="button" class="btn btn-outline-dark mg-prev">Photo précédente</button>
          <button type="button" class="btn btn-outline-dark mg-next">Photo suivante</button>
        </div>` : "";
      gallery.append(`
        <div class="modal fade" id="${lightboxId}" tabindex="-1"
          aria-labelledby="${lightboxId}-title" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content">
              <div class="modal-header">
                <p class="modal-title h5" id="${lightboxId}-title">Photographie du portfolio</p>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button>
              </div>
              <div class="modal-body">
                <img class="lightboxImage img-fluid" alt="">
                <p class="lightbox-announcement visually-hidden" aria-live="polite"></p>
              </div>
              ${controls}
            </div>
          </div>
        </div>`);
    },
    showItemTags(gallery, position, tags) {
      const tagsRow = $('<ul class="my-4 tags-bar nav nav-pills" aria-label="Filtres du portfolio"></ul>');
      const filters = [["all", "Tous"], ...tags.map(tag => [tag, tag])];
      for (const [value, label] of filters) {
        const selected = value === "all";
        const button = $("<button>", {
          type: "button",
          class: "nav-link",
          "data-images-toggle": value,
          "aria-pressed": String(selected),
          text: label
        }).toggleClass("active active-tag", selected);
        tagsRow.append($('<li class="nav-item"></li>').append(button));
      }

      if (position === "bottom") {
        gallery.append(tagsRow);
      } else if (position === "top") {
        gallery.prepend(tagsRow);
      } else {
        console.error(`Unknown tags position: ${position}`);
      }
    },
    filterByTag() {
      if ($(this).hasClass("active-tag")) {
        return;
      }
      const gallery = $(this).closest(".gallery");
      gallery.find(".active-tag").removeClass("active active-tag").attr("aria-pressed", "false");
      $(this).addClass("active active-tag").attr("aria-pressed", "true");

      const tag = $(this).data("images-toggle");

      gallery.find(".gallery-item").each(function() {
        const image = $(this);
        image.closest(".item-column").toggle(tag === "all" || image.data("gallery-tag") === tag);
      });
    }
  };
})(jQuery);
