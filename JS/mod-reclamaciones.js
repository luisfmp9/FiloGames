class Reclamaciones extends HTMLElement {
    connectedCallback() {
        const hoy = new Date().toISOString().split('T')[0];

        this.innerHTML = `
            <section id="reclamaciones" class="container">
                <h2>Libro de Reclamaciones</h2>
                <p class="section-subtitle">
                    Conforme al Código de Protección y Defensa del Consumidor (Perú), registra aquí tu reclamo o queja.
                </p>

                <div class="reclamaciones-empresa-box">
                    <div><strong>Razón Social:</strong> FILO GAMES S.A.C.</div>
                    <div><strong>RUC:</strong> 20614031523</div>
                    <div><strong>Domicilio / Sede:</strong> Trujillo, La Libertad, Perú</div>
                    <div><strong>Correo:</strong> filogamesteam@gmail.com</div>
                </div>

                <form id="form-reclamaciones" action="https://api.web3forms.com/submit" method="POST" class="contact-form">
                    <input type="hidden" name="access_key" value="5ee7f75c-6441-4ef1-ab1c-fcd82f27dcf0">
                    <input type="hidden" name="subject" value="LIBRO DE RECLAMACIONES - FILO GAMES S.A.C.">
                    <input type="hidden" name="from_name" value="Libro de Reclamaciones Web">
                    <input type="hidden" id="hoja-codigo" name="codigo_hoja" value="">
                    <input type="hidden" name="fecha_registro" value="${hoy}">
                    <input type="checkbox" name="botcheck" style="display: none;">

                    <h3 class="reclamaciones-heading">1. Identificación del consumidor</h3>
                    <div class="form-group">
                        <input type="text" name="nombre_completo" class="form-control" placeholder="Nombres y apellidos *" required>
                    </div>
                    <div class="reclamaciones-row">
                        <div class="form-group">
                            <select name="tipo_documento" class="form-control" required>
                                <option value="" disabled selected>Tipo de documento *</option>
                                <option value="DNI">DNI</option>
                                <option value="CE">Carné de Extranjería</option>
                                <option value="Pasaporte">Pasaporte</option>
                                <option value="RUC">RUC</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <input type="text" name="numero_documento" class="form-control" placeholder="Número de documento *" required>
                        </div>
                    </div>
                    <div class="reclamaciones-row">
                        <div class="form-group">
                            <input type="email" name="email" class="form-control" placeholder="Correo electrónico *" required>
                        </div>
                        <div class="form-group">
                            <input type="tel" name="telefono" class="form-control" placeholder="Teléfono / WhatsApp *" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <input type="text" name="domicilio" class="form-control" placeholder="Domicilio *" required>
                    </div>
                    <div class="form-group reclamaciones-check">
                        <label>
                            <input type="checkbox" id="es-menor" name="menor_de_edad" value="Sí">
                            Soy menor de edad (completar datos del padre, madre o apoderado)
                        </label>
                    </div>
                    <div id="apoderado-box" class="form-group" style="display: none;">
                        <input type="text" name="apoderado" class="form-control" placeholder="Nombre y DNI/CE del padre, madre o apoderado">
                    </div>

                    <h3 class="reclamaciones-heading">2. Identificación del bien contratado</h3>
                    <div class="reclamaciones-row">
                        <div class="form-group">
                            <select name="tipo_bien" class="form-control" required>
                                <option value="" disabled selected>Producto o Servicio *</option>
                                <option value="Producto">Producto (ej. merch, tarjeta NFC, juego)</option>
                                <option value="Servicio">Servicio (ej. web, app, desarrollo)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <input type="text" name="monto_reclamado" class="form-control" placeholder="Monto reclamado (ej. S/ 0.00 o $ 0.00)">
                        </div>
                    </div>
                    <div class="form-group">
                        <textarea name="descripcion_bien" class="form-control" rows="3" placeholder="Descripción del producto o servicio contratado *" required></textarea>
                    </div>

                    <h3 class="reclamaciones-heading">3. Detalle de la reclamación</h3>
                    <div class="form-group">
                        <select name="tipo_reclamacion" class="form-control" required>
                            <option value="" disabled selected>Tipo de registro *</option>
                            <option value="Reclamo">Reclamo (disconformidad con el producto o servicio)</option>
                            <option value="Queja">Queja (malestar o descontento respecto a la atención)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <textarea name="detalle_reclamacion" class="form-control" rows="5" placeholder="Detalle de lo ocurrido *" required></textarea>
                    </div>
                    <div class="form-group">
                        <textarea name="pedido_consumidor" class="form-control" rows="3" placeholder="Pedido concreto del consumidor *" required></textarea>
                    </div>

                    <div class="form-group reclamaciones-check">
                        <label>
                            <input type="checkbox" name="acepta_tratamiento" value="Aceptado" required>
                            Declaro que los datos consignados son correctos y autorizo su tratamiento para atender esta hoja (plazo máximo de respuesta: 15 días hábiles).
                        </label>
                    </div>

                    <div class="reclamaciones-actions">
                        <button type="submit" id="btn-enviar-reclamo" class="cta-button">Enviar Hoja de Reclamación</button>
                    </div>
                    <p id="reclamo-estado" class="reclamaciones-estado" aria-live="polite"></p>
                </form>

                <div id="comprobante-reclamo" class="reclamaciones-comprobante" style="display: none;">
                    <h3>Hoja de Reclamación Registrada</h3>
                    <p><strong>Código:</strong> <span id="comp-codigo"></span></p>
                    <p><strong>Fecha:</strong> <span id="comp-fecha"></span></p>
                    <p><strong>Consumidor:</strong> <span id="comp-nombre"></span></p>
                    <p><strong>Tipo:</strong> <span id="comp-tipo"></span></p>
                    <p class="reclamaciones-nota">
                        Conserva este comprobante. La respuesta se comunicará al correo indicado dentro del plazo legal de 15 días hábiles.
                    </p>
                    <button type="button" id="btn-imprimir-reclamo" class="cta-button">Imprimir / Guardar PDF</button>
                </div>
            </section>
        `;

        this.bindEvents();
    }

    generarCodigo() {
        const año = new Date().getFullYear();
        const random = Math.floor(100000 + Math.random() * 900000);
        return `FG-LR-${año}-${random}`;
    }

    bindEvents() {
        const form = this.querySelector('#form-reclamaciones');
        const menorCheck = this.querySelector('#es-menor');
        const apoderadoBox = this.querySelector('#apoderado-box');
        const estadoEl = this.querySelector('#reclamo-estado');
        const btnEnviar = this.querySelector('#btn-enviar-reclamo');
        const comprobante = this.querySelector('#comprobante-reclamo');
        const btnImprimir = this.querySelector('#btn-imprimir-reclamo');

        menorCheck?.addEventListener('change', () => {
            if (!apoderadoBox) return;
            const visible = menorCheck.checked;
            apoderadoBox.style.display = visible ? 'block' : 'none';
            const input = apoderadoBox.querySelector('input');
            if (input) input.required = visible;
        });

        btnImprimir?.addEventListener('click', () => window.print());

        form?.addEventListener('submit', async (e) => {
            e.preventDefault();

            const codigo = this.generarCodigo();
            const codigoInput = this.querySelector('#hoja-codigo');
            if (codigoInput) codigoInput.value = codigo;

            const formData = new FormData(form);
            // Web3Forms usa replyto para responder directo al cliente
            const emailCliente = formData.get('email');
            if (emailCliente) formData.set('replyto', emailCliente);

            btnEnviar.disabled = true;
            btnEnviar.textContent = 'Registrando...';
            estadoEl.textContent = '';

            try {
                const res = await fetch(form.action, {
                    method: 'POST',
                    body: formData
                });
                const data = await res.json();

                if (!res.ok || !data.success) {
                    throw new Error(data.message || 'No se pudo registrar el reclamo.');
                }

                this.querySelector('#comp-codigo').textContent = codigo;
                this.querySelector('#comp-fecha').textContent = formData.get('fecha_registro');
                this.querySelector('#comp-nombre').textContent = formData.get('nombre_completo');
                this.querySelector('#comp-tipo').textContent = formData.get('tipo_reclamacion');

                comprobante.style.display = 'block';
                form.reset();
                if (apoderadoBox) apoderadoBox.style.display = 'none';
                estadoEl.textContent = 'Registro enviado correctamente.';
                comprobante.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } catch (err) {
                estadoEl.textContent = `Error al enviar: ${err.message}. Escribe a filogamesteam@gmail.com.`;
            } finally {
                btnEnviar.disabled = false;
                btnEnviar.textContent = 'Enviar Hoja de Reclamación';
            }
        });
    }
}

customElements.define('mi-reclamaciones', Reclamaciones);