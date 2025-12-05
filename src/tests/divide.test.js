import divide from '../helper/divide'

describe('divide', () => {

    it('devuelve un número cuando los datos son numéricos', () => {
        const resultado = divide(10, 2)
        expect(typeof resultado).toBe('number')
    })

    it('devuelve un null si alguno de los parámetros no es un número', () => {
        const resultado = divide('holaaa', 2)
        
        expect(resultado).toBeNull()
    })

    it('divide correctamente 10 entre 2', () => {
        const resultado = divide(10, 2)
        expect(resultado).toBe(5)
    })

    it('divide correctamente 10 entre 4', () => {
        const resultado = divide(10, 4)
        expect(resultado).toBe(2.5)
    })

    it('devuelve null al intentar dividir entre cero', () => {
        const resultado = divide(10, 0)
        expect(resultado).toBeNull()
    })
})
