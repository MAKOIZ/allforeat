<template>
  <v-app id="dlayout" class="bg-login">
    <v-main class="bg-transparent">
      <v-container
        fluid
        class="fill-height d-flex justify-center align-center bg-transparent"
      >
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>
