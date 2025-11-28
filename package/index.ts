import { definePreset, type Preset } from 'unocss'
import { kebabCase, mergeWith } from 'es-toolkit'

const elementPlusColorLightNumbers = [3, 5, 7, 8, 9]
const elementPlusColorDarkNumbers = [2]
const sizeMap = new Map([
  ['large', 'lg'],
  ['small', 'sm'],
])

type presetOptions = {
  namespace?: string,
  types?: string[],
  bg?: string[],
  text?: string[],
  border?: string[],
  fill?: string[],
  overlay?: string[],
  mask?: string[],
  zIndex?: string[],
  duration?: string[],
  transition?: string[],
  componentSize?: string[],
  borderRadius?: string[],
  fontSize?: string[],
  boxShadow?: string[],
  transitionFunction?: string[],
  breakpoint?:Record<string, string>
}

export default definePreset((options: presetOptions = {}): Preset => {
  const defaultOptions: presetOptions = {
    namespace: 'el',
    types: ['primary', 'success', 'warning', 'error', 'danger', 'info'],
    bg: ['', 'page', 'overlay'],
    text: ['primary', 'regular', 'secondary', 'placeholder', 'disabled'],
    border: ['', 'light', 'lighter', 'extra-light', 'dark', 'darker'],
    fill: ['', 'light', 'lighter', 'extra-light', 'dark', 'darker'],
    overlay: ['', 'light', 'lighter'],
    mask: ['', 'extra-light'],
    zIndex: ['normal', 'top', 'popper'],
    duration: ['', 'fast'],
    transition: ['all', 'fade', 'md-fade', 'fade-linear', 'border', 'box-shadow', 'color'],
    componentSize: ['', 'large', 'small'],
    borderRadius: ['base', 'small', 'round', 'circle'],
    fontSize: ['extra-large', 'large', 'medium', 'base', 'small', 'extra-small'],
    boxShadow: ['', 'light', 'lighter', 'dark'],
    transitionFunction: ['in-out', 'fast'],
    breakpoint:{
      xs: '0px',
      sm: '768px',
      md: '992px',
      lg: '1200px',
      xl: '1920px',
      '2xl': 'initial'
    }
  }
  options = mergeWith(defaultOptions, options,(targetValue, sourceValue) => {
    if(Array.isArray(targetValue)){
      return targetValue.concat(sourceValue)
    }
  })

  const typeColors: Record<string, any> = {};
  (options.types as string[]).forEach((name:string) => {
    typeColors[options.namespace + '-' + name] = {
      DEFAULT: `var(--el-color-${name})`,
    }
    elementPlusColorLightNumbers.forEach((num:number) => {
      typeColors[options.namespace + '-' + name][`light-${num}`] =
        `var(--el-color-${name}-light-${num})`
    })
    elementPlusColorDarkNumbers.forEach((num:number) => {
      typeColors[options.namespace + '-' + name][`dark-${num}`] =
        `var(--el-color-${name}-dark-${num})`
    })
  })

  const getOptions = function (category: string, type = ''): Record<string, any> | any[] {
    if (type === 'rules') {
      const res: any[] = [];
      (options[category as keyof presetOptions] as string[]).forEach((item: string) => {
        if (category === 'componentSize') {
          res.push([
            `h-${options.namespace}-input${item ? '-' + sizeMap.get(item) : ''}`,
            { height: `var(--el-component-size${item ? '-' + item : ''})` },
          ])
        } else if (category === 'zIndex') {
          res.push([`z-${options.namespace}-${item}`, { 'z-index': `var(--el-index-${item})` }])
        } else if (category === 'duration') {
          res.push([
            `duration-${options.namespace}${item ? '-' + item : ''}`,
            { 'transition-duration': `var(--el-transition-duration${item ? '-' + item : ''})` },
          ])
        } else if (category === 'transition') {
          res.push([
            `transition-${options.namespace}-${item}`,
            { transition: `var(--el-transition-${item})` },
          ])
        }
      })
      return res
    }
    const res: Record<string, string> = {};
    (options[category as keyof presetOptions] as string[]).forEach((item: string) => {
      if (category === 'componentSize') {
        res[`${options.namespace}-input${item ? '-' + sizeMap.get(item) : ''}`] =
          `calc(var(--el-component-size${item ? '-' + item : ''}) - 2px)`
      } else if (
        ['borderRadius', 'fontSize', 'boxShadow', 'transitionFunction'].includes(category)
      ) {
        res[`${options.namespace}-${item || 'base'}`] =
          `var(--el-${kebabCase(category)}${item ? '-' + item : ''}${type ? '-' + type : ''})`
      } else {
        res[`${options.namespace}-${item || 'base'}-${category}`] =
          `var(--el-${category}-${type}${item ? '-' + item : ''})`
      }
    })
    return res
  }

  return {
    name: 'unocss-preset-el-plus',
    rules: [
      ...(getOptions('zIndex', 'rules') as any[]),
      ...(getOptions('duration', 'rules') as any[]),
      ...(getOptions('transition', 'rules') as any[]),
      ...(getOptions('componentSize', 'rules') as any[]),
    ],
    theme: {
      colors: {
        ...typeColors,
        ...getOptions('bg', 'color'),
        ...getOptions('text', 'color'),
        ...getOptions('border', 'color'),
        ...getOptions('fill', 'color'),
        ...getOptions('overlay', 'color'),
        ...getOptions('mask', 'color'),
      },
      breakpoint: options.breakpoint,
      radius: getOptions('borderRadius'),
      text: getOptions('fontSize'),
      shadow: getOptions('boxShadow'),
      ease: getOptions('transitionFunction', 'bezier'),
      leading: getOptions('componentSize', 'leading'),
    },
  }
})
