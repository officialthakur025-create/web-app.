
import React, { useEffect, useRef } from 'react';
import { Chart, registerables, ChartConfiguration, ChartItem } from 'chart.js';

Chart.register(...registerables);

const BarChart: React.FC = () => {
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
                    type: 'bar',
                    data: {
                        labels: ['Photoshop', 'Illustrator', 'Figma', 'InDesign', 'AutoCAD', 'SketchUp', 'Premiere Pro'],
                        datasets: [{
                            data: [90, 95, 85, 80, 85, 85, 70],
                            backgroundColor: '#FFFFFF',
                            borderRadius: 4
                        }]
                    },
                    options: {
                        indexAxis: 'y',
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            x: {
                                beginAtZero: true,
                                max: 100,
                                grid: {
                                    display: true,
                                    color: '#374151',
                                    drawBorder: false
                                },
                                ticks: {
                                    callback: (value: string | number) => `${value}%`,
                                    color: '#FFFFFF'
                                }
                            },
                            y: {
                                grid: {
                                    display: false
                                },
                                ticks: {
                                    color: '#FFFFFF'
                                }
                            }
                        },
                        plugins: {
                            legend: {
                                display: false
                            },
                            tooltip: {
                                callbacks: {
                                    title: tooltipTitleCallback,
                                    label: (context: any) => `${context.raw}% Proficiency`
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

export default BarChart;
