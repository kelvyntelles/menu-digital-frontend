"use client"

import React, { useState } from "react";
import restaurantes from "@/../public/data/restaurantes.json";
import Image from "next/image";

interface PageProps {
  params: {
    id: string;
  } | Promise<{ id: string }>;
}

export default function Restaurante({ params }: PageProps) {
  const resolvedParams = React.use(params as Promise<{ id: string }>);
  const id = resolvedParams?.id;

  if (!id) {
    return <div>Carregando...</div>;
  }

  const restaurante = restaurantes.find((r) => r.id.toString() === id);

  if (!restaurante) {
    return <h1>Restaurante não encontrado</h1>;
  }

  const categorias = restaurante.categorias

  const [categoria, setCategoria] = useState(categorias[0]);

  function alterarCategoria(categoriaId: number) {
    const categoriaAtual = categorias.find((c) => c.id === categoriaId);
    if (categoriaAtual) {
        setCategoria(categoriaAtual);
    }
  }

  return (
    <div className="h-full">
      <header className="h-20 flex justify-center items-center">
        <div className="flex flex-row gap-2 justify-center items-center">
            <Image
                src={restaurante.logo}
                alt="Foto do produto"
                width={50}
                height={50}
                className="rounded-full"
            />
            <span className="font-bold">{restaurante.nome}</span>
        </div>
      </header>
      <main className="p-4">
        <h1 className="text-2xl font-bold">
            <span className="text-red-700">»</span>
            {categoria.nome}
        </h1>
        <div className="mt-4 flex flex-col gap-3 mb-16">
            {categoria.produtos?.map((p, index) => (
                <div key={index} className="p-4 bg-neutral-950 rounded-md flex flex-col gap-2">
                    <h4 className="text-center text-xl font-bold">{p.nome}</h4>
                    <Image
                        src={p.imagem}
                        alt="Foto do produto"
                        width={350}
                        height={200}
                    />
                    <p className="text-xs text-neutral-400">{p.descricao}</p>
                    <div className="mt-2">
                        <span className="text-xl">
                            {p.preco?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                    </div>
                </div>
            )) ?? (
                <span>Nenhum produto</span>
            )}
        </div>
      </main>
      <footer className="bg-red-700 bottom-0 left-0 fixed w-full p-3">
        <nav className="flex flex-row items-center gap-3 overflow-x-auto whitespace-nowrap px-2">
            {categorias.map((c) => {
            const isSelecionada = categoria?.id === c.id;

            return (
                <span
                    key={c.id}
                    onClick={() => alterarCategoria(c.id)}
                    className={`p-2 rounded-2xl text-xs cursor-pointer transition-colors duration-200
                    ${isSelecionada ? 'bg-white text-red-700 border-white' : 'bg-transparent text-white border-white'}`}
                >
                    {c.nome}
                </span>
                );
            })}
        </nav>
      </footer>
    </div>
  );
}
