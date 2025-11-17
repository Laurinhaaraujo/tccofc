import PessoasRoutes from './routes/pessoasRoutes.js' 
import ProdutosRoutes from './routes/produtosRoutes.js'
import AdminRoutes from './routes/adminRoutes.js'

export function adicionarRotas(api) {
    api.use('/pessoas', PessoasRoutes); 
    api.use('/produtos', ProdutosRoutes);
    api.use('/admin', AdminRoutes);
}