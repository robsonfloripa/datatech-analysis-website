// Dados simulados baseados no notebook
const dadosVendas = [
    ["Janeiro", 150.5],
    ["Fevereiro", 162.3],
    ["Março", 178.9],
    ["Abril", 145.6],
    ["Maio", 185.2],
    ["Junho", 190.8]
];

const desempenhoFuncionarios = [
    [95, 88, 92],  // Funcionário 1
    [87, 95, 88],  // Funcionário 2
    [91, 87, 85],  // Funcionário 3
    [82, 89, 90],  // Funcionário 4
    [94, 92, 96]   // Funcionário 5
];

const dadosProdutos = {
    nomes: ['Produto A', 'Produto B', 'Produto C', 'Produto D', 'Produto E'],
    vendas: [1200, 850, 1500, 950, 1100],
    avaliacoes: [4.5, 4.2, 4.8, 4.0, 4.6]
};

const dadosClientes = [
    {id: 1, nome: 'Cliente 1', idade: 35, cidade: 'São Paulo', compras: 5800, categoria: 'Premium'},
    {id: 2, nome: 'Cliente 2', idade: 28, cidade: 'Rio de Janeiro', compras: 3200, categoria: 'Basic'},
    {id: 3, nome: 'Cliente 3', idade: 42, cidade: 'São Paulo', compras: 7500, categoria: 'Premium'},
    {id: 4, nome: 'Cliente 4', idade: 31, cidade: 'Curitiba', compras: 4100, categoria: 'Basic'},
    {id: 5, nome: 'Cliente 5', idade: 45, cidade: 'São Paulo', compras: 6300, categoria: 'Premium'},
    {id: 6, nome: 'Cliente 6', idade: 38, cidade: 'Belo Horizonte', compras: 4800, categoria: 'Basic'},
    {id: 7, nome: 'Cliente 7', idade: 29, cidade: 'Rio de Janeiro', compras: 3900, categoria: 'Basic'},
    {id: 8, nome: 'Cliente 8', idade: 52, cidade: 'São Paulo', compras: 8200, categoria: 'Premium'},
    {id: 9, nome: 'Cliente 9', idade: 33, cidade: 'Curitiba', compras: 4600, categoria: 'Basic'},
    {id: 10, nome: 'Cliente 10', idade: 41, cidade: 'Rio de Janeiro', compras: 5500, categoria: 'Premium'}
];

let charts = {};
let clientesFiltrados = [...dadosClientes];

// Inicialização quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    inicializarGraficos();
    calcularEstatisticasVendas();
    preencherTabelaClientes();
    setupScrollSuave();
});

// Configuração do scroll suave
function setupScrollSuave() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Inicializar todos os gráficos
function inicializarGraficos() {
    criarGraficoVendas();
    criarGraficoDesempenho();
    criarGraficoProdutos();
    criarGraficoClientes();
}

// Gráfico de Vendas
function criarGraficoVendas() {
    const ctx = document.getElementById('vendasChart').getContext('2d');
    
    charts.vendas = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dadosVendas.map(item => item[0]),
            datasets: [{
                label: 'Vendas (R$ mil)',
                data: dadosVendas.map(item => item[1]),
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#667eea',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Gráfico de Desempenho dos Funcionários
function criarGraficoDesempenho() {
    const ctx = document.getElementById('desempenhoChart').getContext('2d');
    
    const metricas = ['Produtividade', 'Qualidade', 'Pontualidade'];
    const cores = ['#667eea', '#28a745', '#ffc107'];
    
    charts.desempenho = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: metricas,
            datasets: desempenhoFuncionarios.map((funcionario, index) => ({
                label: `Funcionário ${index + 1}`,
                data: funcionario,
                borderColor: cores[index % cores.length],
                backgroundColor: cores[index % cores.length] + '20',
                borderWidth: 2,
                pointBackgroundColor: cores[index % cores.length]
            }))
        },
        options: {
            responsive: true,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

// Gráfico de Produtos
function criarGraficoProdutos() {
    const ctx = document.getElementById('produtosChart').getContext('2d');
    
    charts.produtos = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Produtos',
                data: dadosProdutos.nomes.map((nome, index) => ({
                    x: dadosProdutos.vendas[index],
                    y: dadosProdutos.avaliacoes[index],
                    nome: nome
                })),
                backgroundColor: dadosProdutos.nomes.map((_, index) => 
                    `hsl(${(index * 360) / dadosProdutos.nomes.length}, 70%, 60%)`
                ),
                borderColor: dadosProdutos.nomes.map((_, index) => 
                    `hsl(${(index * 360) / dadosProdutos.nomes.length}, 70%, 50%)`
                ),
                borderWidth: 2,
                pointRadius: 8
            }]
        },
        options: {
            responsive: true,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.raw.nome}: ${context.raw.x} vendas, ${context.raw.y} estrelas`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Vendas (unidades)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Avaliação (estrelas)'
                    },
                    min: 3.5,
                    max: 5
                }
            }
        }
    });
}

// Gráfico de Clientes por Cidade
function criarGraficoClientes() {
    const ctx = document.getElementById('clientesChart').getContext('2d');
    
    const cidadeCount = {};
    dadosClientes.forEach(cliente => {
        cidadeCount[cliente.cidade] = (cidadeCount[cliente.cidade] || 0) + 1;
    });
    
    charts.clientes = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(cidadeCount),
            datasets: [{
                data: Object.values(cidadeCount),
                backgroundColor: [
                    '#667eea',
                    '#28a745',
                    '#ffc107',
                    '#dc3545',
                    '#17a2b8'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Calcular estatísticas de vendas
function calcularEstatisticasVendas() {
    const valores = dadosVendas.map(item => item[1]);
    const media = valores.reduce((a, b) => a + b, 0) / valores.length;
    const maior = Math.max(...valores);
    const vendasAltas = dadosVendas.filter(item => item[1] > 170).length;
    
    document.getElementById('mediaVendas').textContent = `R$ ${media.toFixed(2)} mil`;
    document.getElementById('maiorVenda').textContent = `R$ ${maior} mil`;
    document.getElementById('vendasAltas').textContent = vendasAltas;
}

// Filtrar vendas altas
function filtrarVendasAltas() {
    const vendasAltas = dadosVendas.filter(item => item[1] > 170);
    
    let resultado = 'Meses com vendas acima de R$ 170 mil:\n\n';
    vendasAltas.forEach(mes => {
        resultado += `${mes[0]}: R$ ${mes[1]} mil\n`;
    });
    
    alert(resultado);
}

// Analisar desempenho dos funcionários
function analisarDesempenho() {
    const medias = desempenhoFuncionarios.map(funcionario => 
        funcionario.reduce((a, b) => a + b, 0) / funcionario.length
    );
    
    const funcionariosDestaque = medias
        .map((media, index) => ({funcionario: index + 1, media}))
        .filter(item => item.media > 90)
        .sort((a, b) => b.media - a.media);
    
    const container = document.getElementById('funcionariosDestaque');
    container.innerHTML = '';
    
    if (funcionariosDestaque.length === 0) {
        container.innerHTML = '<p>Nenhum funcionário com média acima de 90</p>';
        return;
    }
    
    funcionariosDestaque.forEach(item => {
        const div = document.createElement('div');
        div.className = 'employee-item';
        div.innerHTML = `
            <strong>Funcionário ${item.funcionario}</strong><br>
            Média: ${item.media.toFixed(2)}
        `;
        container.appendChild(div);
    });
}

// Analisar correlação dos produtos
function analisarProdutos() {
    const produtosDestaque = dadosProdutos.nomes
        .map((nome, index) => ({
            nome,
            vendas: dadosProdutos.vendas[index],
            avaliacao: dadosProdutos.avaliacoes[index]
        }))
        .filter(produto => produto.vendas > 1050 && produto.avaliacao >= 4.5)
        .sort((a, b) => b.vendas - a.vendas);
    
    const container = document.getElementById('produtosDestaque');
    container.innerHTML = '';
    
    produtosDestaque.forEach(produto => {
        const div = document.createElement('div');
        div.className = 'product-item';
        div.innerHTML = `
            <strong>${produto.nome}</strong><br>
            Vendas: ${produto.vendas} unidades<br>
            Avaliação: ${produto.avaliacao} estrelas
        `;
        container.appendChild(div);
    });
    
    // Calcular correlação
    const correlacao = calcularCorrelacao(dadosProdutos.vendas, dadosProdutos.avaliacoes);
    document.getElementById('correlacao').textContent = correlacao.toFixed(2);
}

// Função para calcular correlação
function calcularCorrelacao(x, y) {
    const n = x.length;
    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
    const sumX2 = x.reduce((sum, xi) => sum + xi * xi, 0);
    const sumY2 = y.reduce((sum, yi) => sum + yi * yi, 0);
    
    const numerador = n * sumXY - sumX * sumY;
    const denominador = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
    
    return numerador / denominador;
}

// Filtrar clientes
function filtrarClientes() {
    const cidadeFiltro = document.getElementById('cidadeFilter').value;
    const categoriaFiltro = document.getElementById('categoriaFilter').value;
    
    clientesFiltrados = dadosClientes.filter(cliente => {
        const cidadeMatch = !cidadeFiltro || cliente.cidade === cidadeFiltro;
        const categoriaMatch = !categoriaFiltro || cliente.categoria === categoriaFiltro;
        return cidadeMatch && categoriaMatch;
    });
    
    atualizarListaClientesFiltrados();
    preencherTabelaClientes();
}

// Atualizar lista de clientes filtrados
function atualizarListaClientesFiltrados() {
    const container = document.getElementById('clientesFiltrados');
    container.innerHTML = '';
    
    if (clientesFiltrados.length === 0) {
        container.innerHTML = '<p>Nenhum cliente encontrado com os filtros selecionados</p>';
        return;
    }
    
    clientesFiltrados.slice(0, 5).forEach(cliente => {
        const div = document.createElement('div');
        div.className = 'client-item';
        div.innerHTML = `
            <strong>${cliente.nome}</strong><br>
            ${cliente.cidade} - ${cliente.categoria}<br>
            Compras: R$ ${cliente.compras.toLocaleString('pt-BR')}
        `;
        container.appendChild(div);
    });
    
    if (clientesFiltrados.length > 5) {
        const div = document.createElement('div');
        div.className = 'client-item';
        div.innerHTML = `<em>... e mais ${clientesFiltrados.length - 5} clientes</em>`;
        container.appendChild(div);
    }
}

// Preencher tabela de clientes
function preencherTabelaClientes() {
    const tbody = document.getElementById('clientesTableBody');
    tbody.innerHTML = '';
    
    clientesFiltrados.forEach(cliente => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${cliente.id}</td>
            <td>${cliente.nome}</td>
            <td>${cliente.idade}</td>
            <td>${cliente.cidade}</td>
            <td>R$ ${cliente.compras.toLocaleString('pt-BR')}</td>
            <td><span class="badge badge-${cliente.categoria.toLowerCase()}">${cliente.categoria}</span></td>
        `;
        tbody.appendChild(tr);
    });
}

// Adicionar estilos para badges na tabela
const style = document.createElement('style');
style.textContent = `
    .badge {
        padding: 4px 12px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: bold;
        color: white;
    }
    .badge-premium {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .badge-basic {
        background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
    }
`;
document.head.appendChild(style);

// Inicializar filtros ao carregar
document.addEventListener('DOMContentLoaded', function() {
    filtrarClientes();
});