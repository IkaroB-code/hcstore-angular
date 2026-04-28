import { Component, ViewEncapsulation } from '@angular/core';
import { NgFor } from '@angular/common';


@Component({
  selector: 'app-products',
  standalone: true,
  imports: [NgFor],
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
  encapsulation: ViewEncapsulation.None
})
export class ProductsComponent {
  produtos = [
    { name:'Adidas Ultra boost', cat:'Tênis', price:'R$610,40', icon:'👟', vendas:1269, estoque:1269, sizes:['38','40','42'], desc:'Corridas de longa distância exigem muito dos atletas.' },
    { name:'Adidas Ultra boost', cat:'Tênis', price:'R$600,40', icon:'👟', vendas:1269, estoque:1269, sizes:['P','M','G'], desc:'Corridas de longa distância exigem muito dos atletas.' },
    { name:'Adidas Ultra boost', cat:'Tênis', price:'R$800,40', icon:'👟', vendas:1269, estoque:1269, sizes:['36','38','40'], desc:'Corridas de longa distância exigem muito dos atletas.' },
    { name:'ADIZERO SL RUNNING', cat:'Corrida', price:'R$364,40', icon:'🏃', vendas:1269, estoque:1269, sizes:['M','G','GG'], desc:'Corridas de longa distância exigem muito dos atletas.' },
    { name:'ULTRABOOST CLEATS', cat:'Tênis', price:'R$800,40', icon:'⚽', vendas:1269, estoque:1269, sizes:['40','42','44'], desc:'Corridas de longa distância exigem muito dos atletas.' },
    { name:'FORUM EXHIBIT LOW', cat:'Tênis', price:'R$674,00', icon:'👟', vendas:109, estoque:1500, sizes:['38','40'], desc:'Corridas de longa distância exigem muito dos atletas.' },
    { name:'Adidas Ultra boost', cat:'Tênis', price:'R$710,40', icon:'👟', vendas:1269, estoque:1269, sizes:['P','M'], desc:'Corridas de longa distância exigem muito dos atletas.' },
    { name:'Adidas Ultra boost', cat:'Tênis', price:'R$600,40', icon:'👟', vendas:1269, estoque:1269, sizes:['G','GG'], desc:'Corridas de longa distância exigem muito dos atletas.' },
    { name:'Adidas Ultra boost', cat:'Tênis', price:'R$800,40', icon:'👟', vendas:1269, estoque:1269, sizes:['36','38','40','42'], desc:'Corridas de longa distância exigem muito dos atletas.' }
  ];

  editarProduto(index: number) {
    console.log('Editar produto:', this.produtos[index]);
    // aqui você pode abrir um modal ou navegar para página de edição
  }

  removerProduto(index: number) {
    this.produtos.splice(index, 1);
  }
}
