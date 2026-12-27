# Coding

Writing consistent and universally recognizable code is vital for any project.
Therefore following [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)
is highly recommended. To enforce consistency few rules are added to eslint
to match gts.

## Project structure

Sample flat project structure for Nuxt 4, based on the [official directory structure](https://nuxt.com/docs/directory-structure). If your project is more complex and bigger than simple landing page consider using [Nuxt layers](https://nuxt.com/docs/getting-started/layers): every directory inside `layers/` is registered automatically.

Sample vue file:

```vue
<script setup lang="ts">
interface Props {
  loading?: boolean; // Boolean props should be optional
}
const props = defineProps<Props>();

const emit = defineEmits<{
  submit: [data: Record<string, unknown>];
}>();

// Project provided first
const { $api } = useNuxtApp();
const route = useRoute();
const { t } = useI18n();
const localePath = useLocalePath();
// Custom composables
const { data: user } = await useApiFetch('/me');

// Other stuff
const name = ref('');

const greeting = computed(() => `Hi, ${name.value}`);

function submit() {
  emit('submit', { name: name.value });
}

watch(name, () => {
  // Do something
});
</script>

<template>...</template>

<style scoped>
...
</style>
```

Directories & Files:

```
/my-awesome-project
  ├── app/                          # Vue app, `~` and `@` aliases
  │    ├── assets/
  │    │    ├── css/
  │    │    ├── fonts/
  │    │    └── images/
  │    │
  │    ├── components/
  │    │    ├── Auth/
  │    │    │    ├── LoginForm.vue    # <AuthLoginForm />
  │    │    │    └── RegisterForm.vue # <AuthRegisterForm />
  │    │    └── User/
  │    │         └── ProfileCard.vue  # <UserProfileCard />
  │    │
  │    ├── composables/
  │    │    └── useApiFetch.ts
  │    │
  │    ├── constants/
  │    │    ├── maska.const.ts
  │    │    └── regexes.const.ts
  │    │
  │    ├── layouts/
  │    │    ├── default.vue
  │    │    └── auth.vue
  │    │
  │    ├── middleware/
  │    │    └── auth.global.ts
  │    │
  │    ├── pages/
  │    │    ├── index.vue
  │    │    ├── login.vue
  │    │    ├── register.vue
  │    │    └── profile.vue
  │    │
  │    ├── plugins/
  │    │    └── api.ts
  │    │
  │    ├── types/                   # Types used only by the Vue app
  │    │    ├── auth.types.ts
  │    │    └── enums/
  │    │         └── status.enum.ts
  │    │
  │    ├── utils/
  │    │    └── format-date.util.ts
  │    │
  │    ├── app.config.ts
  │    ├── app.vue
  │    └── error.vue
  │
  ├── layers/                       # Optional, registered automatically
  │
  ├── public/
  │    └── favicon.ico
  │
  ├── server/                       # Nitro server
  │    ├── api/
  │    ├── middleware/
  │    ├── plugins/
  │    ├── routes/
  │    ├── types/                   # Types used only by the server
  │    └── utils/
  │
  ├── shared/                       # Used by both app and server, `#shared` alias
  │    ├── types/
  │    │    └── user.types.ts
  │    └── utils/
  │         └── sum.util.ts
  │
  ├── test/
  ├── nuxt.config.ts
  ├── package.json
  ├── pnpm-workspace.yaml           # pnpm settings
  └── tsconfig.json                 # Only references the configs in .nuxt/
```

- Code in `shared/` can't import Vue or Nitro code
- Only top level files of `composables/`, `utils/` and `types/` are auto-imported. Import nested ones, such as `types/enums/`, and `constants/` manually
- Augment types inside the directory they apply to: `app/`, `server/` or `shared/`. Don't add a `tsconfig.json` to `server/`
- Composable files must be same as composable function names (`useCamelCase.ts`)
- Middlewares must be `kebab-case.ts`
- Types must be `kebab-case.types.ts` with types suffix
- Enums must be inside types directory and `kebab-case.enum.ts` with enum suffix
- Directories and component names inside `components/` directory all must be `Pascal/Case.vue`
- Utilities must be `kebab-case.util.ts` with util suffix
- Constants must be `kebab-case.const.ts` with const suffix & must use uppercase variable naming: `const RGX_PHONE = /^\d{10,15}$/`
