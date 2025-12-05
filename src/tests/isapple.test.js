import isapple from '../helper/isapple'

describe('isapple', () => {

    it('devuelve un booleano', () => {
        const resultado = isapple('manzana')
        expect(typeof resultado).toBe('boolean')
    })

    it('devuelve true si la cadena es "manzana"', () => {
        const resultado = isapple('manzana')
        expect(resultado).toBe(true)
    })

    it('devuelve false si la cadena no es "manzana"', () => {
        const resultado = isapple('pera')
        expect(resultado).toBe(false)
    })
})
