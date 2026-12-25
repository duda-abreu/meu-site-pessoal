<template>
  <div id="app">
    <SideMenu />
    <div class="page-content">
      <router-view />
    </div>
    <SiteFooter />
  </div>
</template>

<script>
import SideMenu from "@/components/SideMenu.vue";
import SiteFooter from "@/components/SiteFooter.vue";

export default {
  name: "App",
  components: {
    SideMenu,
    SiteFooter
  }
};
</script>

<style>
#app {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.page-content {
  width: 100%;
  padding-top: 100px;
}
</style>