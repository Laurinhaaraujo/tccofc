import { useState } from 'react';
import './App.scss'; 
import Pagamento from './pagamento';
import Cadastro from './cadastro';
import LoginAdmin from './loginAdmin';
import DashboardAdmin from './dashboardAdmin';

export default function App() {
  const [carrinho, setCarrinho] = useState([]);
  const [paginaAtual, setPaginaAtual] = useState('home');
  
  const [isAdmin, setIsAdmin] = useState(false); 


  const adicionarAoCarrinho = (nomeProduto, preco) => {
    const novoProduto = { nome: nomeProduto, preco: preco };
    setCarrinho([...carrinho, novoProduto]);
  };

  const removerDoCarrinho = (indexParaRemover) => {
    const novoCarrinho = carrinho.filter((item, index) => {
      return index !== indexParaRemover;
    });
    setCarrinho(novoCarrinho);
  };

  const totalCarrinho = carrinho.reduce((total, item) => total + item.preco, 0);
  const esvaziarCarrinho = () => {
    setCarrinho([]);
  };

  const handleFakeLogin = () => {
    setIsAdmin(true);
    setPaginaAtual('admin');
  };

  const handleFakeLogout = () => {
    setIsAdmin(false);
    setPaginaAtual('home');
  };

  const irParaPaginaAdmin = () => {
    if (isAdmin) {
      setPaginaAtual('admin');
    } else {
      setPaginaAtual('login');
    }
  };

  return (
    <>
      <header className="header">
        <nav className="navbar">
          <div className="container">
            <a href="#inicio" className="logo" onClick={() => setPaginaAtual('home')}>
              <img src="/image/novologo.png" alt="Logo Flor de Lótus" className="header-logo" />
            </a>
            <div className="nav-links">
              <a href="#inicio" onClick={() => setPaginaAtual('home')}>Início</a>
              <a href="#produtos" onClick={() => setPaginaAtual('home')}>Produtos</a>
              <a href="#obras" onClick={() => setPaginaAtual('home')}>Obras</a>
              <a href="#contato" onClick={() => setPaginaAtual('home')}>Contato</a>
              <a href="#carrinho" onClick={() => setPaginaAtual('home')}>Carrinho</a>
              
              <a href="#cadastro" onClick={() => setPaginaAtual('cadastro')} className="link-cadastro">Cadastre-se</a>
              
              {isAdmin && (
                <a href="#logout" onClick={handleFakeLogout} className="link-logout">Sair</a>
              )}
            </div>
          </div>
        </nav>
      </header>

    
      {paginaAtual === 'home' && (
        <main>
          
          <section id="inicio" className="secao-inicio-banner">
            <div className="inicio-banner-conteudo">
              <h2>Juntas Somos Mais Fortes</h2>
              <p>
                Descubra como apoiamos mulheres em situação de 
                vulnerabilidade, transformando vidas através da arte.
              </p>
              <div className="inicio-banner-botoes">
                <a 
                  href="http://localhost:5174/"
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-banner"
                >
                  Nossa ONG
                </a>
                <a href="#produtos" className="btn-banner-secundario">Ver Produtos</a>
              </div>
            </div>
          </section>

          
          <section id="produtos" className="container secao-produtos">
            <h2>Nossos Produtos</h2>
            <div className="grade-produtos">
              
              <div className="card-produto">
                <img src="/image/lavandinha.png" alt="Sabonete de Lavanda" />
                <h3>Sabonete de Lavanda</h3>
                <p className="preco">R$ 15,00</p>
                <button className="btn-comprar" onClick={() => adicionarAoCarrinho('Sabonete de Lavanda', 15.00)}>
                  Adicionar ao Carrinho
                </button>
              </div>
              
              <div className="card-produto">
                <img src="/image/aveiaemel.png" alt="Sabonete de Aveia e Mel" />
                <h3>Sabonete de Aveia e Mel</h3>
                <p className="preco">R$ 15,00</p>
                <button className="btn-comprar" onClick={() => adicionarAoCarrinho('Sabonete de Aveia e Mel', 15.00)}>
                  Adicionar ao Carrinho
                </button>
              </div>
              
              <div className="card-produto">
                <img src="/image/necessaire.png" alt="Necessaire Floral" />
                <h3>Necessaire Floral</h3>
                <p className="preco">R$ 40,00</p>
                <button className="btn-comprar" onClick={() => adicionarAoCarrinho('Necessaire Floral', 40.00)}>
                  Adicionar ao Carrinho
                </button>
              </div>
              
              <div className="card-produto">
                <img src="/image/bolsa.png" alt="Bolsa De ombro" />
                <h3>Bolsa De ombro</h3>
                <p className="preco">R$ 95,00</p>
                <button className="btn-comprar" onClick={() => adicionarAoCarrinho('Bolsa De ombro', 95.00)}>
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>
          </section>
          <hr />
          
          <section id="obras" className="container secao-produtos">
            <h2>Nossas Obras</h2>
            <div className="grade-produtos">
              
              <div className="card-produto">
                <img src="/image/pintura.png" alt="Tela Abstrata Floral" />
                <h3>Tela Abstrata Floral</h3>
                <p className="preco">R$ 120,00</p>
                <button className="btn-comprar" onClick={() => adicionarAoCarrinho('Tela Abstrata Floral', 120.00)}>
                  Adicionar ao Carrinho
                </button>
              </div>

              <div className="card-produto">
                <img src="/image/aquarela.png" alt="Aquarela de Paisagem" />
                <h3>Aquarela de Paisagem</h3>
                <p className="preco">R$ 95,00</p>
                <button className="btn-comprar" onClick={() => adicionarAoCarrinho('Aquarela de Paisagem', 95.00)}>
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>
          </section>
          <hr />
       
          
          <section className="contato-container" id="contato">
            <h2>Contato e Pedidos</h2>
            <p className="subtitulo">Entre em contato para tirar dúvidas ou fazer um pedido personalizado!</p>
            <div className="info-wrapper">
              <div className="info-card contato-canais">
                <h3>Nossos Canais de Atendimento</h3>
                <p><i className="fas fa-envelope"></i> flordelotus@gmail.com</p>
                <p><i className="fas fa-phone"></i> 11 97036 5432</p>
                <p><i className="fas fa-map-marker-alt"></i> Veleiros, 463 - São Paulo</p>
              </div>
              <div className="info-card carrinho-status" id="carrinho">
                <h3><i className="fas fa-shopping-cart"></i> Seu Carrinho</h3>
                {carrinho.length === 0 ? (
                  <p className="status-carrinho">(O carrinho está vazio)</p>
                ) : (
                  <div className="carrinho-items">
                    {carrinho.map((item, index) => (
                      <div className="carrinho-item" key={index}>
                        <span className="item-nome">{item.nome}</span>
                        <span className="item-preco">R$ {item.preco.toFixed(2)}</span>
                        <button 
                          className="btn-remover-item" 
                          onClick={() => removerDoCarrinho(index)}
                          title="Remover item"
                        >
                          &times;
                        </button>
                      </div>
                    ))}
                    <p className="carrinho-total">
                      <strong>Total: R$ {totalCarrinho.toFixed(2)}</strong>
                    </p>
                  </div>
                )}
                {carrinho.length > 0 && (
                  <button className="btn-finalizar" onClick={() => setPaginaAtual('pagamento')}>
                    Finalizar Compra
                  </button>
                )}
              </div>
            </div>
          </section>
        </main>
      )}

      {paginaAtual === 'pagamento' && (
  <Pagamento 
    totalCompra={totalCarrinho} 

    onVoltar={() => {
      esvaziarCarrinho(); 
      setPaginaAtual('home');
    }}

    esvaziarCarrinho={esvaziarCarrinho}
  />
)}

      
      
      {paginaAtual === 'cadastro' && (
        <Cadastro 
          onVoltar={() => setPaginaAtual('home')} 
        />
      )}

      
      {paginaAtual === 'login' && (
        <LoginAdmin 
          onLogin={handleFakeLogin} 
          onVoltar={() => setPaginaAtual('home')} 
        />
      )}

      {paginaAtual === 'admin' && isAdmin && (
        <DashboardAdmin 
          onLogout={handleFakeLogout} 
        />
      )}
     

      <footer>
        <div className="footer-container">
          <div className="footer-pagamento">
        
          </div>
          <div className="footer-copyright">
            <p>© 2025 Flor de Lótus. Todos os direitos reservados.</p>
            
            
            <a href="#admin" className="link-footer-admin" onClick={irParaPaginaAdmin}>
              Acesso Admin
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
