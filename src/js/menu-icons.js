/* Core's menus hardcode the SAME image for several items in index.html: in the Setup
   dropdown images/customicons.png for Applications, Access Tokens AND Mobile Devices, and
   images/users.png for My Profile; in the main menu images/energy.png for both Energy
   Dashboard and Energy vs Weather (the admin and the user menu each have that entry). So
   those items are indistinguishable.
   The theme cannot edit core's index.html; instead, once the menu has rendered, repoint each
   <img> at a distinct theme icon.

   This runs regardless of the Machinon Settings tile-grid feature: when that grid is enabled
   it replaces the dropdown (settings_page.js), and the still-present hidden <img> are patched
   harmlessly; when it is disabled the core dropdown is what the user sees, now with distinct
   icons. Uses whenElementRenders (page.js), which loads earlier in THEME_MODULES. */
var DROPDOWN_ICON_FIX = {
    mApplications: "images/app.png",
    mAccessTokens: "images/accesstokens.png",
    mMobile: "images/mobile.png",
    mProfile: "images/userprofile.png",
    mEnergyWeather: "images/energyweather.png",
    mEnergyWeatherUser: "images/energyweather.png"
};
whenElementRenders("dropdown-icon-fix", "#mAccessTokens img", function() {
    Object.keys(DROPDOWN_ICON_FIX).forEach(function(id) {
        $("#" + id + " > a > img").attr("src", DROPDOWN_ICON_FIX[id]);
    });
});
