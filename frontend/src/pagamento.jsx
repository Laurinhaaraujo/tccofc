import React, { useState, useEffect } from 'react';
import './pagamento.scss';

const chavepix = "00020126430014BR.GOV.BCB.PIX0121flordelotus@gmail.com5204000053039865802BR5901N6001C62240520IntituicaoFlorDeLotus63049199";
const email = "flordelotus@gmail.com";

const Pagamento = ({ totalCompra, onVoltar, esvaziarCarrinho }) => { 
  const [metodo, setMetodo] = useState('pix');
  const [etapa, setEtapa] = useState('selecao');
  
  const [valorFinal, setValorFinal] = useState(0); 
  const [cartao, setCartao] = useState({
    nomeTitular: "",
    numero: "",
    validade: "",
    cvv: ""
  });

  const handleFinalizar = () => {
    setValorFinal(totalCompra); 

    if (metodo === 'cartao') {
      const { nomeTitular, numero, validade, cvv } = cartao;
      if (!nomeTitular || !numero || !validade || !cvv) {
        alert("Preencha os dados do cartão corretamente antes de continuar!");
        return;
      }

      const numeroLimpo = numero.replace(/\s+/g, '');
      if (!/^\d{13,19}$/.test(numeroLimpo)) {
        alert("Número do cartão inválido.");
        return;
      }
      if (!/^\d{3,4}$/.test(cvv)) {
        alert("CVV inválido.");
        return;
      }
      
      setEtapa('confirmacao_cartao');
      return;
    }
    if (metodo === 'pix') {
      setEtapa('confirmacao_pix');
      return;
    }

    alert(`O pagamento via ${metodo} estará disponível em breve!`);
  };

  const handleCopiaChave = () => {
    navigator.clipboard.writeText(chavepix);
    alert(`Chave Pix "Copia e Cola" copiada para sua área de transferência!`);
  };
  if (etapa === 'selecao') {
    return (
      <main className="pagamento-container">
        <h2>Finalizar Pedido</h2>

        <div className="resumo-pedido">
          <h3>Resumo da Compra</h3>
          <div className="item-resumo">
            <span>Total:</span>
            <strong>R$ {totalCompra.toFixed(2).replace('.', ',')}</strong>
          </div>
        </div>

        <div className="formas-pagamento">
          <h3>Formas de Pagamento</h3>

          <div className="opcao-pagamento">
            <input type="radio" id="pix" name="metodo" value="pix"
              checked={metodo === 'pix'}
              onChange={(e) => setMetodo(e.target.value)}
            />
            <label htmlFor="pix">Pix (Aprovação imediata)</label>
          </div>

          <div className="opcao-pagamento">
            <input type="radio" id="cartao" name="metodo" value="cartao"
              checked={metodo === 'cartao'}
              onChange={(e) => setMetodo(e.target.value)}
            />
            <label htmlFor="cartao">Cartão de Crédito</label>
          </div>
        </div>
        {metodo === 'cartao' && (
          <div className="form-cartao">
            <h3>Dados do Cartão</h3>
            <div className="campo">
              <label>Nome no Cartão</label>
              <input type="text" placeholder="Nome do titular" value={cartao.nomeTitular} onChange={(e) => setCartao({ ...cartao, nomeTitular: e.target.value })} />
            </div>
            <div className="campo">
              <label>Número do Cartão</label>
              <input type="text" inputMode="numeric" placeholder="1234 5678 9012 3456" value={cartao.numero} onChange={(e) => setCartao({ ...cartao, numero: e.target.value })} />
            </div>
            <div className="linha">
              <div className="campo">
                <label>Validade (MM/AA)</label>
                <input type="text" placeholder="MM/AA" value={cartao.validade} onChange={(e) => setCartao({ ...cartao, validade: e.target.value })} />
              </div>
              <div className="campo">
                <label>CVV</label>
                <input type="password" inputMode="numeric" placeholder="123" value={cartao.cvv} onChange={(e) => setCartao({ ...cartao, cvv: e.target.value })} />
              </div>
            </div>
          </div>
        )}

        <button className="btn-finalizar" onClick={handleFinalizar}>
          Confirmar Pedido
        </button>

        <button className="btn-voltar" onClick={onVoltar}>
          &larr; Voltar para a loja
        </button>
      </main>
    );
  }
  if (etapa === 'confirmacao_pix') {
    return (
      <main className="pagamento-container">
        <h2>Pague com Pix</h2>

        <div className="pix-confirmacao">
          <p>Para finalizar, faça um Pix no valor de:</p>
          <strong className="valor-pix">R$ {valorFinal.toFixed(2).replace('.', ',')}</strong>

          <p>Use a chave Pix **Copia e Cola** abaixo:</p> 

          <div className="pix-copia-cola-wrapper">
            <input type="text" value={chavepix} readOnly className="chave-pix-input" />
            <button className="btn-copiar-chave" onClick={handleCopiaChave}>
              Copiar Chave
            </button>
          </div>

          <div className="aviso-pix">
            <strong>Importante:</strong>
            <p>Após o pagamento, envie o comprovante para:</p>
            <strong>{email}</strong>
            <p>Seu pedido será enviado após a confirmação.</p>
          </div>
        </div>
        <button className="btn-voltar" onClick={() => { 

            esvaziarCarrinho(); 
            onVoltar(); 
        }}>
          &larr; Voltar para o Início
        </button>
      </main>
    );
  }

  if (etapa === 'confirmacao_cartao') {
    const mascarado = cartao.numero ? ('**** **** **** ' + cartao.numero.slice(-4)) : '';
    return (
      <main className="pagamento-container">
        <h2>Pagamento com Cartão</h2>

        <div className="pix-confirmacao">
          <p>Pagamento processado no cartão:</p>
          <strong className="valor-pix">R$ {valorFinal.toFixed(2).replace('.', ',')}</strong>

          <p>Cartão: {mascarado}</p>
          <p>Titular: {cartao.nomeTitular}</p>

          <div className="aviso-pix">
            <strong>Importante:</strong>
            <p>Este é um exemplo de fluxo — para pagamentos reais integre um gateway.</p>
            <p>Se desejar, envie comprovante ou dados para: <strong>{email}</strong></p>
          </div>
        </div>
        <button className="btn-voltar" onClick={() => { 
            esvaziarCarrinho(); 
            onVoltar(); 
        }}>
          &larr; Voltar para o Início
        </button>
      </main>
    );
  }

  return null;
};

export default Pagamento;