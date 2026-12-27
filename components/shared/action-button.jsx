import { buttonVariants } from '@/components/ui/button'

export function ActionButton({ href, variant = 'default', size = 'lg', className = '', children, ...props }) {
  const classes = `${buttonVariants({ variant, size })} site-button site-button--${variant} ${className}`.trim()

  if (href) {
    return <a className={classes} href={href} {...props}>{children}</a>
  }

  return <button className={classes} {...props}>{children}</button>
}
