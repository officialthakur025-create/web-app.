
import React, { useEffect, useRef } from 'react';
import { Chart, registerables, ChartConfiguration, ChartItem } from 'chart.js';

Chart.register(...registerables);

const DonutChart: React.FC = () => {
    const chartRef = useRef<HTMLCanvasElement>(null);
    const chartInstanceRef = useRef<Chart | null>(null);

    useEffect(() => {
        if (chartRef.current) {
            const ctx = chartRef.current.getContext('2d');
            if (ctx) {
                if (chartInstanceRef.current) {
                    chartInstanceRef.current.destroy();
                }

                const tooltipTitleCallback = (tooltipItems: any) => {
                    const item = tooltipItems[0];
                    let label = item.chart.data.labels[item.dataIndex];
                    return Array.isArray(label) ? label.join(' ') : label;
                };

                const chartConfig: ChartConfiguration = {
                    type: 'doughnut',
                    data: {
                        labels: ['Graphic Design', 'Architectural Design', 'Video Editing'],
                        datasets: [{
                            data: [50, 40, 10],
                            backgroundColor: ['#FFFFFF', '#A78BFA', '#7DD3FC'],
                            borderColor: '#000000',
                            borderWidth: 4,
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: '70%',
                        plugins: {
                            legend: {
                                position: 'bottom',
                                labels: {
                                    font: {
                                        family: "'Inter', sans-serif",
                                        size: 14
                                    },
                                    color: '#FFFFFF'
                                }
                            },
                            tooltip: {
                                callbacks: {
                                    title: tooltipTitleCallback
                                }
                            }
                        }
                    }
                };

                chartInstanceRef.current = new Chart(ctx as ChartItem, chartConfig);
            }
        }

        return () => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.destroy();
                chartInstanceRef.current = null;
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return <canvas ref={chartRef}></canvas>;
};

export default DonutChart;
