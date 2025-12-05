import { render, screen } from "@testing-library/react";
import FormUsuario from "../components/FormUsuario";
import userEvent from "@testing-library/user-event";

describe('FormUsuario componente', () => {

    let button;
    let input;
    let titulo;

    beforeEach(() => {
        render(<FormUsuario />);
        button = screen.getByRole('button');
        input = screen.getByRole('textbox');
        titulo = screen.getByRole('heading', { level: 2 });
    });

    it('se renderiza el botón', () => {
        expect(button).toBeInTheDocument();
    });

    it('se renderiza el campo de texto', () => {
        expect(input).toBeInTheDocument();
    });

    it('se renderiza la cabecera de nivel 2', () => {
        expect(titulo).toBeInTheDocument();
    });

    it('al escribir y pulsar el botón se borra el campo de texto', async () => {
        const user = userEvent.setup();
        await user.clear(input);
        await user.type(input, 'Joel');
        await user.click(button);
        expect(input).toHaveValue('');
    });
});
