import { Button } from "@/components/ui/button";
import ItemSelectorDialog, { SearchField, SortField } from "./ItemSelectorDialog";
import { User, Package, Calendar } from "lucide-react";

// Exemplo de tipo de dados para demonstrar reutilização
interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    createdAt: Date;
    supplier: string;
}

interface ProductSelectorProps {
    products: Product[];
    isLoading?: boolean;
    error?: string | Error | null;
    onSelect?: (selectedProducts: Product[]) => void;
}

// Exemplo de como usar o ItemSelectorDialog com diferentes tipos de dados
export default function ProductSelector({ products, isLoading, error, onSelect }: ProductSelectorProps) {
    
    // Configuração dos campos de busca para produtos
    const searchFields: SearchField[] = [
        { key: 'name', label: 'Nome do Produto', placeholder: 'Buscar por nome...' },
        { key: 'category', label: 'Categoria', placeholder: 'Buscar por categoria...' },
        { key: 'supplier', label: 'Fornecedor', placeholder: 'Buscar por fornecedor...' }
    ];

    // Configuração dos campos de ordenação para produtos
    const sortFields: SortField[] = [
        { key: 'name', label: 'Nome' },
        { key: 'category', label: 'Categoria' },
        { key: 'price', label: 'Preço' },
        { key: 'stock', label: 'Estoque' },
        { key: 'createdAt', label: 'Data de Criação' }
    ];

    // Função para obter o ID do produto
    const getItemId = (product: Product) => product.id;

    // Função para renderizar cada produto
    const renderItem = (product: Product, isSelected: boolean) => (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm">
                    {product.name}
                </h4>
                <span className={`px-2 py-1 rounded-full text-xs ${
                    product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                    {product.stock > 0 ? 'Em Estoque' : 'Sem Estoque'}
                </span>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                    <Package className="h-3 w-3" />
                    <span>{product.category}</span>
                </div>
                <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>{new Intl.DateTimeFormat('pt-BR').format(product.createdAt)}</span>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                <div>
                    <span className="font-medium text-muted-foreground">Fornecedor: </span>
                    <span className="text-blue-600 font-medium">{product.supplier}</span>
                </div>
                <div className="flex items-center space-x-1">
                    <span className="font-medium text-muted-foreground">Preço: </span>
                    <span className="text-green-600 font-semibold">
                        {new Intl.NumberFormat('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                        }).format(product.price)}
                    </span>
                </div>
            </div>
            
            <div className="text-sm">
                <span className="font-medium text-muted-foreground">Estoque: </span>
                <span className={`font-medium ${
                    product.stock > 10 ? 'text-green-600' : 
                    product.stock > 0 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                    {product.stock} unidades
                </span>
            </div>
        </div>
    );

    // Botão trigger personalizado
    const triggerButton = (
        <Button type="button" variant="outline">
            <Package className="w-4 h-4" />Selecionar Produtos
        </Button>
    );

    return (
        <ItemSelectorDialog<Product>
            items={products}
            isLoading={isLoading}
            error={error}
            searchFields={searchFields}
            sortFields={sortFields}
            getItemId={getItemId}
            renderItem={renderItem}
            title="Selecionar Produtos"
            triggerButton={triggerButton}
            onSelect={onSelect}
            defaultSearchField="name"
            defaultSortField="name"
            maxHeight="max-h-80"
        />
    );
}

// Exemplo de uso do componente:
// 
// const products: Product[] = [
//     {
//         id: '1',
//         name: 'Notebook Dell',
//         category: 'Eletrônicos',
//         price: 2500.00,
//         stock: 5,
//         createdAt: new Date(),
//         supplier: 'Dell Inc.'
//     },
//     // ... mais produtos
// ];
// 
// <ProductSelector 
//     products={products}
//     isLoading={false}
//     error={null}
//     onSelect={(selectedProducts) => {
//         console.log('Produtos selecionados:', selectedProducts);
//     }}
// />