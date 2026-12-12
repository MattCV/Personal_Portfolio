'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from './LanguageProvider';

const PROJECTS_PER_PAGE = 3;
const projectLinks: Record<number, string> = {
  2: 'https://github.com/MattCV/Dekache',
};

const projectStacks = [
  ['React', 'TypeScript', 'Tailwind CSS'],
  ['UI/UX Design', 'React Native', 'Mobile Architecture'],
  ['Python', 'T-SQL (SQL Server)', 'Backend Logic', 'Database Management'],
];

const dekacheImages = [
  '/projects/dekache/01_Inicio_Sesion.webp',
  '/projects/dekache/02_Tablero_Kanban.webp',
  '/projects/dekache/03_Registro_Pedidos.webp',
  '/projects/dekache/04_Menu_Recetas.webp',
  '/projects/dekache/05_Editar_Producto.webp',
  '/projects/dekache/06_Editar_Receta.webp',
  '/projects/dekache/07_Inventario.webp',
  '/projects/dekache/08_Control_Insumos.webp',
  '/projects/dekache/09_Registro_Personal.webp',
];

const dekacheImageHeights = [824, 824, 828, 825, 824, 826, 825, 824, 825];

export default function Projects() {
  const { copy } = useLanguage();
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pageCount = Math.ceil(copy.projects.cards.length / PROJECTS_PER_PAGE);
  const firstProjectIndex = currentPage * PROJECTS_PER_PAGE;
  const visibleProjects = copy.projects.cards.slice(
    firstProjectIndex,
    firstProjectIndex + PROJECTS_PER_PAGE,
  );
  const previewProject =
    selectedProject === null ? null : copy.projects.cards[selectedProject];
  const previewImages = selectedProject === 2 ? dekacheImages : [];
  const slideCount = Math.max(previewImages.length, 1);
  const openProjectPreview = (projectIndex: number) => {
    setCurrentSlide(0);
    setSelectedProject(projectIndex);
  };
  const showPreviousSlide = () => {
    setCurrentSlide((slide) => (slide - 1 + slideCount) % slideCount);
  };
  const showNextSlide = () => {
    setCurrentSlide((slide) => (slide + 1) % slideCount);
  };

  useEffect(() => {
    if (selectedProject === null) {
      return;
    }

    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="bg-[#050505] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-end justify-between gap-4 sm:mb-12">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-[#818cf8]">{copy.projects.eyebrow}</p>
            <h2 className="text-2xl font-bold sm:text-3xl">{copy.projects.title}</h2>
          </div>
          <span className="hidden font-mono text-sm font-semibold tracking-wide text-gray-300 sm:block">
            {String(firstProjectIndex + 1).padStart(2, '0')} — {String(Math.min(firstProjectIndex + PROJECTS_PER_PAGE, copy.projects.cards.length)).padStart(2, '0')}
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <article
              key={project.name}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`${project.name} — ${copy.projects.preview.viewProject}`}
              onClick={() => openProjectPreview(firstProjectIndex + index)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  openProjectPreview(firstProjectIndex + index);
                }
              }}
              className={`group relative isolate flex min-h-[300px] cursor-pointer flex-col overflow-hidden rounded-xl border border-[#25283a] bg-gradient-to-br from-[#151724] via-[#10111a] to-[#0a0a0d] p-5 text-left transition-colors hover:border-[#818cf8]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8] sm:p-7 ${
                index === 0
                  ? 'md:col-span-2 lg:row-span-2 lg:min-h-[500px] lg:p-9'
                  : ''
              }`}
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#818cf8]/10 blur-3xl transition group-hover:bg-[#818cf8]/20" />
                {index === 0 && (
                  <div className="absolute inset-x-0 top-0 h-1/2 opacity-40">
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_35%,rgba(129,140,248,0.12)_35.2%,transparent_35.6%,transparent_58%,rgba(129,140,248,0.1)_58.2%,transparent_58.6%)]" />
                    <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#818cf8]/20 sm:h-52 sm:w-52" />
                    <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#818cf8]/30 sm:h-36 sm:w-36" />
                    <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a5b4fc] shadow-[0_0_24px_8px_rgba(129,140,248,0.4)]" />
                  </div>
                )}
              </div>

              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[0.16em] text-gray-500">
                  {String(firstProjectIndex + index + 1).padStart(2, '0')}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] ${
                    index === 0
                      ? 'border-[#818cf8]/40 bg-[#818cf8]/10 text-[#a5b4fc]'
                      : index === 1
                        ? 'border-amber-300/20 bg-amber-300/5 text-amber-200/80'
                        : 'border-emerald-300/20 bg-emerald-300/5 text-emerald-200/80'
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div className={`mt-auto ${index === 0 ? 'pt-48 sm:pt-60' : 'pt-14'}`}>
                <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[9px] tracking-[0.12em] text-gray-400">
                  <span className="border border-[#818cf8]/40 px-2 py-1 text-[#a5b4fc]">{project.role}</span>
                  {project.category && <span>{project.category}</span>}
                </div>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {project.name}
                  <span className="ml-2 text-sm font-normal text-gray-400 sm:text-base">{project.subtitle}</span>
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-400">{project.description}</p>
                <ul aria-label={copy.projects.technologyStack} className="mt-5 flex flex-wrap gap-2">
                  {projectStacks[firstProjectIndex + index].map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-gray-300"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
          <span className="relative top-0.5 flex h-9 items-center font-mono text-xs font-semibold tracking-[0.12em] text-gray-300">
            {copy.projects.page} {String(currentPage + 1).padStart(2, '0')} / {String(pageCount).padStart(2, '0')}
          </span>
          <div aria-label={copy.projects.pages} className="flex gap-2">
            <button
              type="button"
              aria-label={copy.projects.previous}
              disabled={currentPage === 0 || pageCount <= 1}
              onClick={() => setCurrentPage((page) => Math.max(0, page - 1))}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-gray-300 transition hover:border-[#818cf8]/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/15 disabled:hover:text-gray-300"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                <path d="m14.5 5-7 7 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label={copy.projects.next}
              disabled={currentPage >= pageCount - 1 || pageCount <= 1}
              onClick={() => setCurrentPage((page) => Math.min(pageCount - 1, page + 1))}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-gray-300 transition hover:border-[#818cf8]/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/15 disabled:hover:text-gray-300"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                <path d="m9.5 5 7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {previewProject && selectedProject !== null && (
          <dialog
            ref={dialogRef}
            aria-labelledby="project-preview-title"
            aria-describedby="project-preview-description"
            onClose={() => setSelectedProject(null)}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                event.currentTarget.close();
              }
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault();
                event.currentTarget.close();
              } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                showPreviousSlide();
              } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                showNextSlide();
              }
            }}
            className="fixed inset-0 m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-[1120px] overflow-y-auto rounded-[20px] border border-[rgba(61,83,111,0.8)] bg-[linear-gradient(138deg,#17263c_7%,#101722_79%)] p-0 text-white shadow-[0_24px_64px_rgba(0,0,0,0.42)] backdrop:bg-black/55 backdrop:backdrop-blur-[2px] sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)]"
          >
            <div className="px-4 pb-6 pt-5 sm:px-7 sm:pb-8 sm:pt-7 lg:px-10 lg:pb-10">
              <header className="mb-[10px] h-[80px] border-b border-[#35465f]/70">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 id="project-preview-title" className="truncate text-2xl font-semibold leading-10 tracking-tight text-[#f5f5f5] sm:text-[32px]">
                        {previewProject.name}
                      </h2>
                      <span className="rounded-full border border-[#2c6956] bg-[#14382f] px-[10px] py-1 font-mono text-[10px] font-medium leading-[18px] text-[#89e2be]">
                        {copy.projects.preview.statuses[selectedProject]}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="rounded-[6px] border border-[#3a547b] bg-[#1d3150]/70 px-[10px] py-1 font-mono text-[10px] font-medium leading-[18px] text-[#b4ccff]">
                        {copy.projects.preview.categories[selectedProject]}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={copy.projects.preview.close}
                    onClick={() => dialogRef.current?.close()}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#40516a] bg-[#202e42] text-[26px] leading-none text-[#ff383c] hover:bg-[#2b3c54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9dbaff]"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
              </header>

              <div
                className="relative flex w-full min-h-[240px] max-h-[62vh] touch-pan-y items-center justify-center overflow-hidden rounded-[12px] bg-[#090E1A]"
                onTouchStart={(event) => {
                  if (event.touches.length === 1) {
                    touchStartRef.current = {
                      x: event.touches[0].clientX,
                      y: event.touches[0].clientY,
                    };
                  }
                }}
                onTouchEnd={(event) => {
                  const touchStart = touchStartRef.current;
                  touchStartRef.current = null;
                  if (!touchStart) {
                    return;
                  }

                  const touchEnd = event.changedTouches[0];
                  const deltaX = touchStart.x - touchEnd.clientX;
                  const deltaY = touchStart.y - touchEnd.clientY;

                  if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
                    if (deltaX > 0) {
                      showNextSlide();
                    } else {
                      showPreviousSlide();
                    }
                  }
                }}
              >
                {previewImages.length > 0 ? (
                  <Image
                    src={previewImages[currentSlide]}
                    alt={copy.projects.preview.imageCaptions[currentSlide]}
                    width={1600}
                    height={dekacheImageHeights[currentSlide]}
                    priority={currentSlide === 0}
                    quality={100}
                    sizes="(max-width: 1120px) 100vw, 1040px"
                    className="h-auto w-auto max-h-[62vh] max-w-full object-contain"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${previewProject.name} — ${copy.projects.preview.conceptDescription}`}
                    className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,rgba(157,186,255,0.15),transparent_50%),linear-gradient(138deg,#17263c,#101722_78%)]"
                  >
                    <div aria-hidden="true" className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(148,163,184,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.14)_1px,transparent_1px)] [background-size:36px_36px]" />
                    <div aria-hidden="true" className="absolute h-[70%] aspect-square rounded-full border border-[#9dbaff]/15 sm:h-[82%]" />
                    <div aria-hidden="true" className="absolute h-[48%] aspect-square rounded-full border border-[#9dbaff]/20" />
                    <div className="relative flex flex-col items-center gap-3 text-center">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#a9c4ff]">
                        {copy.projects.preview.concept}
                      </span>
                      <span className="text-2xl font-semibold tracking-tight text-[#d1dbeb] sm:text-4xl">
                        {previewProject.name}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 flex h-8 items-center justify-between gap-3 font-mono text-[9px] font-medium uppercase tracking-[0.08em] sm:text-[10px]">
                <span className="min-w-0 flex-1 truncate text-[#a9c4ff]">
                  {String(currentSlide + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')} · {previewImages.length > 0
                    ? copy.projects.preview.imageCaptions[currentSlide]
                    : copy.projects.preview.concept}
                </span>
                <div aria-label={copy.projects.preview.imageNavigation} className="flex shrink-0 items-center justify-center gap-1">
                  {Array.from({ length: slideCount }, (_, slide) => (
                    <button
                      key={slide}
                      type="button"
                      aria-label={`${copy.projects.preview.image} ${String(slide + 1).padStart(2, '0')}`}
                      aria-current={slide === currentSlide ? 'true' : undefined}
                      onClick={() => setCurrentSlide(slide)}
                      className="flex h-8 w-5 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9dbaff]"
                    >
                      <span className={`h-[5px] w-3 origin-center rounded-full will-change-transform transition-transform duration-150 ease-out ${
                        slide === currentSlide
                          ? 'scale-x-100 bg-[#9dbaff]'
                          : 'scale-x-[0.4167] bg-[#74859e]'
                      }`} />
                    </button>
                  ))}
                </div>
                <span className="hidden flex-1 text-right text-[9px] tracking-[0.1em] text-[#acbad0] sm:inline">
                  {copy.projects.preview.navigationHint}
                </span>
                <span className="inline flex-1 text-right text-[9px] tracking-[0.1em] text-[#acbad0] sm:hidden">
                  {copy.projects.preview.mobileNavigationHint}
                </span>
              </div>
              <div aria-hidden="true" className="relative mt-[10px] h-[3px] w-full overflow-hidden bg-[#34435a]">
                <div
                  className="absolute inset-y-0 left-0 w-full origin-left bg-[#9dbaff] will-change-transform transition-transform duration-150 ease-out"
                  style={{ transform: `scaleX(${(currentSlide + 1) / slideCount})` }}
                />
              </div>

              <div className="mt-6 grid gap-7 xl:grid-cols-[minmax(0,650px)_340px] xl:gap-[50px]">
                <div>
                  <h3 className="mb-2 font-mono text-[10px] font-medium uppercase leading-[18px] tracking-[0.08em] text-[#a9c4ff]">
                    {copy.projects.preview.about}
                  </h3>
                  <p id="project-preview-description" className="text-[15px] leading-[1.5] text-[#d1dbeb] sm:text-[17px]">
                    {copy.projects.preview.detailedDescriptions[selectedProject] || previewProject.description}
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-mono text-[10px] font-medium uppercase leading-[18px] tracking-[0.08em] text-[#a9c4ff]">
                    {copy.projects.preview.techStack}
                  </h3>
                  <ul aria-label={copy.projects.preview.techStack} className="flex flex-wrap gap-2">
                    {(copy.projects.preview.technologyStacks[selectedProject] ?? []).map((technology) => (
                      <li
                        key={technology}
                        className={`rounded-[6px] border px-[10px] py-1 font-mono text-[10px] font-medium leading-[18px] ${
                          selectedProject === 2 && technology === 'Python'
                            ? 'border-[#3c7168] bg-[#193d38] text-[#c6f2e3]'
                            : selectedProject === 2 && technology === 'SQL Server'
                              ? 'border-[#6a547a] bg-[#35283f] text-[#e2d0f0]'
                              : 'border-[#3a5473] bg-[#1b2e47] text-[#c6d9f5]'
                        }`}
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                  {projectLinks[selectedProject] && (
                    <a
                      href={projectLinks[selectedProject]}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-8 flex h-[50px] items-center justify-between gap-3 rounded-[9px] bg-white px-[22px] text-[15px] font-semibold text-[#101c32] transition hover:bg-[#dbe8ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9dbaff] xl:mt-[51px]"
                    >
                      {copy.projects.preview.viewGithub}
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                        <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </dialog>
        )}
      </div>
    </section>
  );
}
