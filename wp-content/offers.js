jQuery(document).ready(function () {
  const menuItem = jQuery(".js-menu-link");
  const menuItemList = jQuery("#menu-item-1810 .ast-menu-toggle");
  menuItem.click(() => menuItemList.click());

  jQuery.ajax({
    url: "https://api.adkey-seo.com/api/website/get-website/685",
    type: "GET",
    dataType: "json",
    success: function (response) {
      const topList = jQuery(".table-row");
      let j = 0;
      for (let i = 0; i < topList.length; i++) {
        if (j >= response.offers.length) {
          j = 0;
        }
        const links = topList[i].querySelectorAll("a");

        links.forEach((link) => {
          link.setAttribute("href", response.offers[j].link);
        });
        j++;
      }
    },
    error: function (xhr, status, error) {
      console.error("Fetch error:", error);
    },
  });
});
