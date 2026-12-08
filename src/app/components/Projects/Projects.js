'use client'

import React, { useEffect, useRef } from 'react';

import { BlogCard, CardFooter, CardInfo, CarouselButton, CarouselControls, ExternalLinks, GridContainer, HeaderThree, Hr, ProjectsHeading, Tag, TagList, TitleContent, UtilityList, Img } from './ProjectsStyles';
import { Section, SectionDivider, SectionTitle } from '../../styles/GlobalComponents';
import { projects } from '../../constants/constants';

const SCROLL_DELAY_MS = 800;
const SCROLL_PX_PER_SECOND = 24;

const ProjectCard = ({ project: { title, description, tags, visit, image, source } }) => {
  const infoRef = useRef(null);
  const frameRef = useRef(0);

  const stopScroll = () => cancelAnimationFrame(frameRef.current);

  const startScroll = (event) => {
    // Touch users scroll the description by hand.
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    stopScroll();
    let start;
    const step = (now) => {
      const info = infoRef.current;
      if (!info) return;
      start ??= now + SCROLL_DELAY_MS;
      const top = Math.max(0, now - start) * SCROLL_PX_PER_SECOND / 1000;
      info.scrollTop = top;
      if (top < info.scrollHeight - info.clientHeight) {
        frameRef.current = requestAnimationFrame(step);
      }
    };
    frameRef.current = requestAnimationFrame(step);
  };

  const resetScroll = (event) => {
    stopScroll();
    if (event.pointerType === 'mouse') {
      infoRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  return (
    <BlogCard onPointerEnter={startScroll} onPointerLeave={resetScroll} onWheel={stopScroll} onPointerDown={stopScroll}>
      {image && <Img src={image} alt={`Screenshot of the ${title} project`} loading='lazy'/>}
      <TitleContent>
        <HeaderThree title>{title}</HeaderThree>
        <Hr/>
      </TitleContent>
      <CardInfo ref={infoRef} tabIndex='0' onKeyDown={stopScroll}>{description}</CardInfo>
      <CardFooter>
        <TitleContent stack>Stack</TitleContent>
        <TagList>
          {tags.map((tag, index)=>(
            <Tag key={index}>{tag}</Tag>
          ))}
        </TagList>
        <UtilityList>
          <ExternalLinks href={visit} left target='_blank' rel='noopener noreferrer'>View</ExternalLinks>
          {/* Client work without a public repo shows View on its own. */}
          {source && (
            <ExternalLinks href={source} target='_blank' rel='noopener noreferrer'>Source</ExternalLinks>
          )}
        </UtilityList>
      </CardFooter>
    </BlogCard>
  );
};

const Projects = () => {
  const carouselRef = useRef(null);

  const moveCarousel = (direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    carousel.scrollBy({ left: direction * carousel.clientWidth, behavior: 'smooth' });
  };

  return (
    <Section id='projects'>
      <SectionDivider/>
      <ProjectsHeading>
        <SectionTitle main>Projects</SectionTitle>
        <CarouselControls aria-label='Project carousel controls'>
          <CarouselButton type='button' onClick={() => moveCarousel(-1)} aria-label='Previous projects' aria-controls='projects-carousel'>
            <span aria-hidden='true'>←</span>
          </CarouselButton>
          <CarouselButton type='button' onClick={() => moveCarousel(1)} aria-label='Next projects' aria-controls='projects-carousel'>
            <span aria-hidden='true'>→</span>
          </CarouselButton>
        </CarouselControls>
      </ProjectsHeading>
      <GridContainer id='projects-carousel' ref={carouselRef} aria-label='Projects' aria-roledescription='carousel' tabIndex='0'>
        {projects.map((project)=>(
          <ProjectCard key={project.id} project={project}/>
        ))}
      </GridContainer>
    </Section>
  );
};

export default Projects;
