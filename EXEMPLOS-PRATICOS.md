# 🎓 EXEMPLOS PRÁTICOS - DataTech Solutions

Este arquivo contém exemplos de código Python utilizados no site, com explicações detalhadas.

## 📋 1. ANÁLISE COM LISTAS

### Exemplo: Vendas Mensais
```python
# 1. Criação da lista de vendas
vendas_mensais = [
    ["Janeiro", 150.5],
    ["Fevereiro", 162.3],
    ["Março", 178.9],
    ["Abril", 145.6],
    ["Maio", 185.2],
    ["Junho", 190.8]
]

# 2. Filtragem com list comprehension
vendas_altas = [mes for mes in vendas_mensais if mes[1] > 170]
print("Vendas acima de R$ 170k:")
for mes in vendas_altas:
    print(f"{mes[0]}: R$ {mes[1]} mil")

# 3. Cálculo de estatísticas
media = sum(mes[1] for mes in vendas_mensais) / len(vendas_mensais)
maior = max(vendas_mensais, key=lambda x: x[1])
print(f"Média: R$ {media:.2f} mil")
print(f"Maior venda: {maior[0]} - R$ {maior[1]} mil")
```

**💡 Vantagens das Listas:**
- Sintaxe simples e intuitiva
- Flexível para diferentes tipos de dados
- List comprehension para filtragem elegante

---

## 🔢 2. ANÁLISE COM MATRIZES NUMPY

### Exemplo: Desempenho de Funcionários
```python
import numpy as np

# 1. Criação da matriz (funcionários x métricas)
# Métricas: [Produtividade, Qualidade, Pontualidade]
desempenho = np.array([
    [95, 88, 92],  # Funcionário 1
    [87, 95, 88],  # Funcionário 2
    [91, 87, 85],  # Funcionário 3
    [82, 89, 90],  # Funcionário 4
    [94, 92, 96]   # Funcionário 5
])

# 2. Cálculo de médias por funcionário (axis=1 = por linha)
medias = np.mean(desempenho, axis=1)
print("Médias por funcionário:", medias)

# 3. Encontrar funcionários destaque (média > 90)
funcionarios_destaque = np.where(medias > 90)[0]
print("Funcionários destaque (índices):", funcionarios_destaque)

# 4. Melhor métrica por funcionário
melhores_metricas = np.argmax(desempenho, axis=1)
metricas = ['Produtividade', 'Qualidade', 'Pontualidade']
for i, metrica_idx in enumerate(melhores_metricas):
    print(f"Funcionário {i+1}: melhor em {metricas[metrica_idx]}")

# 5. Estatísticas gerais da matriz
print(f"Média geral: {np.mean(desempenho):.2f}")
print(f"Melhor métrica geral: {metricas[np.argmax(np.mean(desempenho, axis=0))]}")
```

**💡 Vantagens do NumPy:**
- Operações vetorizadas (muito mais rápidas)
- Funções estatísticas built-in
- Economia de memória
- Broadcasting automático

---

## ➡️ 3. ANÁLISE COM VETORES NUMPY

### Exemplo: Análise de Produtos
```python
import numpy as np

# 1. Criação dos vetores paralelos
produtos = np.array(['Produto A', 'Produto B', 'Produto C', 'Produto D', 'Produto E'])
vendas = np.array([1200, 850, 1500, 950, 1100])
avaliacoes = np.array([4.5, 4.2, 4.8, 4.0, 4.6])

# 2. Filtragem com múltiplas condições
media_vendas = np.mean(vendas)
# Produtos com vendas acima da média E avaliação >= 4.5
produtos_destaque = produtos[(vendas > media_vendas) & (avaliacoes >= 4.5)]

print(f"Média de vendas: {media_vendas:.0f}")
print("Produtos em destaque:", produtos_destaque)

# 3. Cálculo de correlação manual
def correlacao_manual(x, y):
    n = len(x)
    sum_x = np.sum(x)
    sum_y = np.sum(y)
    sum_xy = np.sum(x * y)
    sum_x2 = np.sum(x * x)
    sum_y2 = np.sum(y * y)
    
    numerador = n * sum_xy - sum_x * sum_y
    denominador = np.sqrt((n * sum_x2 - sum_x**2) * (n * sum_y2 - sum_y**2))
    
    return numerador / denominador

# 4. Correlação usando NumPy (mais simples)
correlacao = np.corrcoef(vendas, avaliacoes)[0, 1]
print(f"Correlação vendas x avaliações: {correlacao:.3f}")

# 5. Interpretação da correlação
if correlacao > 0.7:
    print("Correlação forte positiva!")
elif correlacao > 0.3:
    print("Correlação moderada positiva")
elif correlacao > -0.3:
    print("Correlação fraca")
else:
    print("Correlação negativa")
```

**💡 Vantagens dos Vetores:**
- Operações elemento a elemento automáticas
- Filtragem booleana eficiente
- Funções estatísticas otimizadas

---

## 📊 4. ANÁLISE COM DATAFRAMES PANDAS

### Exemplo: Base de Clientes
```python
import pandas as pd

# 1. Criação do DataFrame
dados_clientes = {
    'ID': range(1, 11),
    'Nome': ['Cliente ' + str(i) for i in range(1, 11)],
    'Idade': [35, 28, 42, 31, 45, 38, 29, 52, 33, 41],
    'Cidade': ['São Paulo', 'Rio de Janeiro', 'São Paulo', 'Curitiba', 
               'São Paulo', 'Belo Horizonte', 'Rio de Janeiro', 'São Paulo',
               'Curitiba', 'Rio de Janeiro'],
    'Compras_2023': [5800, 3200, 7500, 4100, 6300, 4800, 3900, 8200, 4600, 5500],
    'Categoria': ['Premium', 'Basic', 'Premium', 'Basic', 
                  'Premium', 'Basic', 'Basic', 'Premium', 'Basic', 'Premium']
}

df_clientes = pd.DataFrame(dados_clientes)

# 2. Filtragem básica com condições booleanas
sp_alto_valor = df_clientes[
    (df_clientes['Cidade'] == 'São Paulo') & 
    (df_clientes['Compras_2023'] > 5000)
]
print("Clientes de SP com compras > R$ 5000:")
print(sp_alto_valor[['Nome', 'Compras_2023']])

# 3. Filtragem com .loc (baseada em rótulos)
rj_clientes = df_clientes.loc[df_clientes['Cidade'] == 'Rio de Janeiro']
print(f"\nClientes do RJ: {len(rj_clientes)}")

# 4. Filtragem com .query (sintaxe SQL-like)
idade_30_40 = df_clientes.query('30 <= Idade <= 40')
print(f"\nClientes entre 30-40 anos: {len(idade_30_40)}")

# 5. Agrupamento e agregação
resumo_cidade = df_clientes.groupby('Cidade').agg({
    'Compras_2023': ['mean', 'sum', 'count'],
    'Idade': 'mean'
}).round(2)
print("\nResumo por cidade:")
print(resumo_cidade)

# 6. Análise por quartis
quartis = df_clientes['Compras_2023'].quantile([0.25, 0.5, 0.75])
print(f"\nQuartis de compras:")
print(f"Q1 (25%): R$ {quartis[0.25]:.0f}")
print(f"Q2 (50%): R$ {quartis[0.5]:.0f}")
print(f"Q3 (75%): R$ {quartis[0.75]:.0f}")

# 7. Top clientes (quartil superior)
top_clientes = df_clientes[df_clientes['Compras_2023'] > quartis[0.75]]
print(f"\nTop clientes (quartil superior): {len(top_clientes)}")
print(top_clientes[['Nome', 'Compras_2023']].sort_values('Compras_2023', ascending=False))
```

**💡 Vantagens do Pandas:**
- Sintaxe intuitiva tipo SQL
- Múltiplas formas de filtragem
- Agrupamento e agregação poderosos
- Integração com diversos formatos de dados

---

## 🤔 QUANDO USAR CADA ESTRUTURA?

### 📋 Use LISTAS quando:
- Dados simples e pequenos
- Prototipagem rápida
- Mistura de tipos de dados
- Não precisa de cálculos matemáticos complexos

### 🔢 Use NUMPY quando:
- Cálculos matemáticos intensivos
- Dados numéricos homogêneos
- Performance é crítica
- Integração com machine learning

### 📊 Use PANDAS quando:
- Dados tabulares complexos
- Múltiplas colunas e tipos
- Análise exploratória de dados
- Relatórios e agregações

---

## 🚀 DICAS DE PERFORMANCE

```python
import time
import numpy as np
import pandas as pd

# Comparação de performance
dados = list(range(1000000))

# Lista Python
start = time.time()
resultado_lista = [x * 2 for x in dados]
tempo_lista = time.time() - start

# NumPy
array_dados = np.array(dados)
start = time.time()
resultado_numpy = array_dados * 2
tempo_numpy = time.time() - start

print(f"Lista Python: {tempo_lista:.4f}s")
print(f"NumPy: {tempo_numpy:.4f}s")
print(f"NumPy é {tempo_lista/tempo_numpy:.1f}x mais rápido!")
```

**🎯 Resultado típico: NumPy é 10-100x mais rápido para operações matemáticas!**