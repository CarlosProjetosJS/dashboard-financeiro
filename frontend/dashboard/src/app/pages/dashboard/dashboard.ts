import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';
import { CommonModule } from '@angular/common';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {

  data: any;

  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
  this.dashboardService.getDashboard().subscribe({
    next: (res) => {
      console.log("Dados recebidos:", res);
      this.data = res;

      this.cdr.detectChanges(); // atualiza tela
      
      this.criarGrafico();
      this.criarGraficoPizza();

      this.criarGrafico(); // 👈 AQUI
    },
    error: (err) => {
      console.error("Erro ao buscar dados:", err);
    }
  });
}
criarGrafico() {
  setTimeout(() => {
    const canvas = document.getElementById("meuGrafico") as HTMLCanvasElement;

    if (!canvas) return;

    new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['Vendas', 'Pedidos'],
        datasets: [{
          label: 'Resumo',
          data: [this.data.vendas, this.data.pedidos],
          backgroundColor: [
            '#2ecc71',
            '#e67e22'
          ],
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });

  }, 300);
}
criarGraficoPizza() {
  setTimeout(() => {
    const canvas = document.getElementById("graficoPizza") as HTMLCanvasElement;

    if (!canvas) return;

    new Chart(canvas, {
      type: 'pie',
      data: {
        labels: ['Usuários', 'Pedidos'],
        datasets: [{
          data: [this.data.usuarios, this.data.pedidos],
          backgroundColor: [
            '#3498db',
            '#9b59b6'
          ]
        }]
      }
    });

  }, 300);
}
}