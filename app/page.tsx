"use client";
import data from "@/app/api/books.json";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import Image from "next/image";
import { useState } from "react";
const pelis = data;

export default function Home() {
  const [selectedBook, setSelectedBook] = useState<any[]>([]);

  const [sliderValue, setSliderValue] = useState<number[]>([2500]);
  const [selectValue, setSelectValue] = useState<string | undefined>(undefined);
  const [removeBook, setRemoveBook] = useState<any>(null);

  const items = [
    { label: "Fantasía", value: "Fantasía" },
    { label: "Ciencia ficción", value: "Ciencia ficción" },
    { label: "Zombies", value: "Zombies" },
    { label: "Terror", value: "Terror" },
  ];

  const handleBookClick = (book) => {
    setSelectedBook([...selectedBook, book]);
  };

  const handleSliderChange = (value: number[]) => {
    // Aquí puedes manejar el cambio del valor del slider
    setSliderValue([...value, value[0]]);
    return value;
  };

  const handleSelectChange = (value: string | null) => {
    setSelectValue(value ?? undefined);
  };

  function handlerRemoveBook(ISBN: any): void {
    selectedBook.forEach((book: any, index: number) => {
      if (book.ISBN === ISBN) {
        const updatedBooks = [...selectedBook];
        updatedBooks.splice(index, 1);
        setSelectedBook(updatedBooks);
      }
    });
  }

  return (
    <main className="flex flex-col items-center h-full justify-center font-sans gap-4 ">
      <h1 className="text-2xl font-bold flex flex-1 py-4">
        {selectedBook.length > 0 ? (
          <h2 className="text-xl font-semibold">
            Con libros en la lista de lectura
          </h2>
        ) : (
          <h2 className="text-xl font-semibold">
            Sin libros en la lista de lectura
          </h2>
        )}
      </h1>
      <div className="flex flex-1 items-start justify-center gap-4">
        <div className="flex flex-col items-center justify-start gap-4">
          <div className="flex-1 flex justify-center gap-4">
            <div>
              <h2>Filtrar por paginas</h2>
              <Slider
                defaultValue={[0]}
                max={2500}
                step={1}
                onValueChange={(value) => handleSliderChange(value)}
              />
            </div>
            <div>
              <Select
                items={items}
                value={selectValue ?? null}
                onValueChange={handleSelectChange}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filtrar por generos" />
                </SelectTrigger>

                <SelectContent>
                  <SelectGroup>
                    {items.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {pelis.library
              .filter(({ book }) =>
                selectValue ? book.genre === selectValue : true,
              )
              .filter(({ book }) => book.pages <= sliderValue[0])
              .map(({ book }) => (
                <Image
                  key={book.ISBN}
                  src={book.cover}
                  width={128}
                  height={192}
                  alt={book.title}
                  onClick={() => handleBookClick(book)}
                  className="w-32 h-48 object-cover"
                />
              ))}
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-4 border-l-2 border-blue-400 pl-4">
          <p>Lista de lectura</p>
          <div className="grid grid-cols-2 gap-4">
            {selectedBook.map((book: any) => (
              <Image
                key={book.ISBN}
                src={book.cover}
                width={128}
                height={192}
                onClick={() => handlerRemoveBook(book.ISBN)}
                alt={book.title}
                className="w-32 h-48 object-cover"
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
