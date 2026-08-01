<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { LoaderCircle } from '@lucide/svelte';
  import { cn } from '../cn';

  type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  type Size = 'sm' | 'md' | 'lg' | 'icon';

  type Props = HTMLButtonAttributes & {
    variant?: Variant;
    size?: Size;
    loading?: boolean;
    children: Snippet;
    leading?: Snippet;
    trailing?: Snippet;
  };

  let {
    class: className,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    type = 'button',
    children,
    leading,
    trailing,
    ...rest
  }: Props = $props();

  const variants: Record<Variant, string> = {
    primary:
      'border-brand-700 bg-brand-700 text-white shadow-sm hover:border-brand-800 hover:bg-brand-800 active:bg-brand-900',
    secondary:
      'border-brand-100 bg-brand-50 text-brand-900 hover:border-brand-200 hover:bg-brand-100',
    outline:
      'border-ink-300 bg-white text-ink-800 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-800',
    ghost: 'border-transparent bg-transparent text-ink-700 hover:bg-ink-100 hover:text-ink-950',
    danger: 'border-red-700 bg-red-700 text-white hover:border-red-800 hover:bg-red-800'
  };

  const sizes: Record<Size, string> = {
    sm: 'min-h-8 gap-1.5 rounded-lg px-3 text-xs',
    md: 'min-h-10 gap-2 rounded-[var(--radius-control)] px-4 text-sm',
    lg: 'min-h-12 gap-2.5 rounded-xl px-5 text-base',
    icon: 'size-10 rounded-[var(--radius-control)] p-0'
  };
</script>

<button
  {...rest}
  {type}
  disabled={disabled || loading}
  aria-busy={loading}
  class={cn(
    'inline-flex select-none items-center justify-center border font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 active:translate-y-px',
    variants[variant],
    sizes[size],
    className
  )}
>
  {#if loading}
    <LoaderCircle class="size-4 animate-spin" aria-hidden="true" />
  {:else if leading}
    {@render leading()}
  {/if}

  {@render children()}

  {#if trailing}
    {@render trailing()}
  {/if}
</button>
